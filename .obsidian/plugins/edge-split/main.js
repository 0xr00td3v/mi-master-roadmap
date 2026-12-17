const { Plugin, TFile, Notice } = require("obsidian");

const DEBUG = false;  // avisos de diagnóstico (poner en true para depurar)
const EDGE = 0.22;    // 22% del ancho de la nota a cada lado = zona de activación
const STALE_MS = 700; // la última zona vale solo si se registró hace menos de esto

module.exports = class EdgeSplit extends Plugin {
  onload() {
    this.overlay = null;
    this.pending = null;      // { file, leaf, side, t }
    this.seen = null;         // arrastre ya notificado (identidad del draggable)
    this.lastSide = null;

    this.onDragOver = this.onDragOver.bind(this);
    this.onDrop = this.onDrop.bind(this);
    this.onDragEnd = this.onDragEnd.bind(this);
    this.onKey = this.onKey.bind(this);

    this.attach(document);
    this.registerEvent(this.app.workspace.on("window-open", (_w, win) => this.attach(win.document)));

    this.addCommand({ id: "next-pane", name: "Ir al siguiente split", callback: () => this.cycle(1) });
    this.addCommand({ id: "prev-pane", name: "Ir al split anterior", callback: () => this.cycle(-1) });
    this.addCommand({ id: "new-blank-split", name: "Nuevo split en blanco", callback: () => this.newBlankSplit() });
  }

  onunload() { this.hideOverlay(); this.overlay?.remove(); }

  attach(doc) {
    this.registerDomEvent(doc, "dragover", this.onDragOver, true);
    this.registerDomEvent(doc, "drop", this.onDrop, true);
    this.registerDomEvent(doc, "dragend", this.onDragEnd, true);
    this.registerDomEvent(doc, "keydown", this.onKey, true);
  }

  log(msg, ms = 2000) { if (DEBUG) new Notice("Edge Split: " + msg, ms); }

  /* ---------- Arrastrar a los bordes ---------- */

  dragged() {
    const d = this.app.dragManager?.draggable;
    if (!d) return null;
    let file = null;
    if (d.file instanceof TFile) file = d.file;
    else if (d.type === "files" && d.files?.[0] instanceof TFile) file = d.files[0];
    return file ? { d, file } : null;
  }

  zoneAt(e) {
    let found = null;
    this.app.workspace.iterateRootLeaves((leaf) => {
      const r = leaf.containerEl.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      const rel = (e.clientX - r.left) / r.width;
      if (rel <= EDGE) found = { leaf, side: "left", rect: r };
      else if (rel >= 1 - EDGE) found = { leaf, side: "right", rect: r };
    });
    return found;
  }

  onDragOver(e) {
    const info = this.dragged();
    if (!info) return;
    if (this.seen !== info.d) { this.seen = info.d; this.log("detecto " + info.file.basename); }

    const z = this.zoneAt(e);
    if (!z) { this.pending = null; this.lastSide = null; this.hideOverlay(); return; }

    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "link";

    this.pending = { file: info.file, leaf: z.leaf, side: z.side, t: performance.now() };
    if (this.lastSide !== z.side) { this.lastSide = z.side; this.log("zona " + z.side, 1200); }
    this.showOverlay(z);
  }

  onDrop(e) {
    const p = this.pending;
    if (!p) return;
    e.preventDefault();
    e.stopPropagation();
    this.open(p);
  }

  // Plan B: si el navegador no entregó el "drop", se abre al terminar el arrastre dentro de la zona.
  onDragEnd() {
    const p = this.pending;
    if (p && performance.now() - p.t < STALE_MS) this.open(p);
    this.reset();
  }

  async open(p) {
    this.pending = null;               // evita abrir dos veces (drop + dragend)
    this.hideOverlay();
    const ws = this.app.workspace;
    try {
      const leaf = ws.createLeafBySplit(p.leaf, "vertical", p.side === "left");
      await leaf.openFile(p.file);
      ws.setActiveLeaf(leaf, { focus: true });
      this.log("abierto " + p.file.basename + " → " + p.side);
    } catch (err) {
      console.error("[edge-split]", err);
      new Notice("Edge Split: error al abrir el split (ver consola)");
    }
  }

  reset() { this.pending = null; this.seen = null; this.lastSide = null; this.hideOverlay(); }

  showOverlay(z) {
    if (!this.overlay) this.overlay = document.body.createDiv({ cls: "edge-split-overlay" });
    const r = z.rect, w = r.width / 2;
    Object.assign(this.overlay.style, {
      top: r.top + "px", height: r.height + "px", width: w + "px",
      left: (z.side === "left" ? r.left : r.left + w) + "px",
    });
    this.overlay.addClass("is-visible");
  }

  hideOverlay() { this.overlay?.removeClass("is-visible"); }

  /* ---------- Ctrl+Tab entre splits ---------- */

  panes() {
    const out = [];
    this.app.workspace.iterateRootLeaves((leaf) => {
      const r = leaf.containerEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) out.push({ leaf, x: r.left, y: r.top });
    });
    out.sort((a, b) => (Math.abs(a.x - b.x) > 10 ? a.x - b.x : a.y - b.y));
    return out.map((p) => p.leaf);
  }

  cycle(dir) {
    const panes = this.panes();
    if (panes.length < 2) return false;
    const current = this.app.workspace.getMostRecentLeaf(this.app.workspace.rootSplit);
    let i = panes.indexOf(current);
    i = i === -1 ? 0 : (i + dir + panes.length) % panes.length;
    this.app.workspace.setActiveLeaf(panes[i], { focus: true });
    return true;
  }

  // Nuevo espacio dividido, vacío, a la derecha del panel activo; queda enfocado para abrir algo con Ctrl+O.
  newBlankSplit() {
    const ws = this.app.workspace;
    const current = ws.getMostRecentLeaf(ws.rootSplit);
    if (!current) return;
    const leaf = ws.createLeafBySplit(current, "vertical", false);
    ws.setActiveLeaf(leaf, { focus: true });
  }

  onKey(e) {
    if (e.key !== "Tab" || !e.ctrlKey || e.altKey || e.metaKey) return;
    // Ctrl+Shift+Tab: nuevo split en blanco. Ctrl+Tab: siguiente split (con uno solo, Obsidian cambia de pestaña).
    if (e.shiftKey) { e.preventDefault(); e.stopPropagation(); this.newBlankSplit(); return; }
    if (this.cycle(1)) { e.preventDefault(); e.stopPropagation(); }
  }
};
