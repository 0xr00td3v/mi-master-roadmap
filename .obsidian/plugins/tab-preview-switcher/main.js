const { Plugin, Component, MarkdownRenderer, setIcon } = require("obsidian");

module.exports = class TabPreviewSwitcher extends Plugin {
  async onload() {
    this.mru = [];          // leaves, más reciente primero
    this.items = [];
    this.index = 0;
    this.overlay = null;
    this.comp = null;

    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);
    this.cancel = this.cancel.bind(this);

    this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf) => this.touch(leaf)));
    this.app.workspace.onLayoutReady(() => this.touch(this.app.workspace.getMostRecentLeaf(this.app.workspace.rootSplit)));

    // En fase de captura sobre window: llega antes que Obsidian y que Edge Split.
    window.addEventListener("keydown", this.onKeyDown, true);
    window.addEventListener("keyup", this.onKeyUp, true);
    window.addEventListener("blur", this.cancel);
    this.register(() => {
      window.removeEventListener("keydown", this.onKeyDown, true);
      window.removeEventListener("keyup", this.onKeyUp, true);
      window.removeEventListener("blur", this.cancel);
    });
  }

  onunload() { this.close(); }

  touch(leaf) {
    if (!leaf) return;
    this.mru = [leaf, ...this.mru.filter((l) => l !== leaf)];
  }

  // Pestañas del grupo (panel) activo, ordenadas por uso reciente.
  groupLeaves() {
    const ws = this.app.workspace;
    const cur = ws.getMostRecentLeaf(ws.rootSplit);
    const group = cur?.parent?.children;
    if (!group || !Array.isArray(group)) return { cur, leaves: [] };
    const alive = group.filter((l) => l?.view);
    const ranked = this.mru.filter((l) => alive.includes(l));
    const rest = alive.filter((l) => !ranked.includes(l));
    return { cur, leaves: [...ranked, ...rest] };
  }

  onKeyDown(e) {
    if (this.overlay) {
      if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); this.cancel(); return; }
      if (e.key === "Tab" && e.ctrlKey) {
        e.preventDefault(); e.stopImmediatePropagation();
        this.move(e.shiftKey ? -1 : 1);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); e.stopImmediatePropagation(); this.move(1); return; }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); e.stopImmediatePropagation(); this.move(-1); return; }
      if (e.key === "Enter") { e.preventDefault(); e.stopImmediatePropagation(); this.commit(); return; }
      return;
    }
    if (e.key !== "Tab" || !e.ctrlKey || e.altKey || e.metaKey) return;
    const { cur, leaves } = this.groupLeaves();
    if (leaves.length < 2) return; // con una sola pestaña, deja actuar a Edge Split / Obsidian
    e.preventDefault(); e.stopImmediatePropagation();
    this.items = leaves;
    const start = Math.max(0, leaves.indexOf(cur));
    this.index = (start + (e.shiftKey ? -1 : 1) + leaves.length) % leaves.length;
    // Con MRU, la actual es la primera; "siguiente" = la segunda.
    if (this.mru.includes(cur)) {
      this.index = e.shiftKey ? leaves.length - 1 : 1;
    }
    this.open();
  }

  onKeyUp(e) {
    if (this.overlay && e.key === "Control") { this.commit(); }
  }

  move(dir) {
    this.index = (this.index + dir + this.items.length) % this.items.length;
    this.refreshSelection();
  }

  commit() {
    const leaf = this.items[this.index];
    this.close();
    if (leaf) this.app.workspace.setActiveLeaf(leaf, { focus: true });
  }

  cancel() { this.close(); }

  close() {
    this.overlay?.remove();
    this.overlay = null;
    this.comp?.unload();
    this.comp = null;
    this.items = [];
  }

  /* ---------- UI ---------- */

  open() {
    const items = this.items;
    this.close();
    this.items = items;
    this.comp = new Component();
    this.comp.load();

    this.overlay = document.body.createDiv({ cls: "tps-overlay" });
    const panel = this.overlay.createDiv({ cls: "tps-panel" });
    const grid = panel.createDiv({ cls: "tps-grid" });
    this.cards = [];

    items.forEach((leaf, i) => {
      const card = grid.createDiv({ cls: "tps-card" });
      const head = card.createDiv({ cls: "tps-head" });
      const icon = head.createSpan({ cls: "tps-icon" });
      try { setIcon(icon, leaf.view.getIcon?.() || "file"); } catch (_) {}
      head.createSpan({ cls: "tps-title", text: leaf.getDisplayText?.() || "Nueva pestaña" });
      const body = card.createDiv({ cls: "tps-body" });
      this.fillPreview(leaf, body);
      card.addEventListener("mousedown", (ev) => { ev.preventDefault(); this.index = i; this.commit(); });
      card.addEventListener("mouseenter", () => { this.index = i; this.refreshSelection(); });
      this.cards.push(card);
    });
    this.refreshSelection();
  }

  refreshSelection() {
    this.cards?.forEach((c, i) => c.toggleClass("is-selected", i === this.index));
    this.cards?.[this.index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  async fillPreview(leaf, body) {
    const file = leaf.view?.file;
    const type = leaf.view?.getViewType?.();
    if (file && file.extension === "md" && type === "markdown") {
      try {
        let text = await this.app.vault.cachedRead(file);
        text = text.replace(/^---\n[\s\S]*?\n---\n?/, "").trim();
        const excerpt = text.split("\n").slice(0, 30).join("\n").slice(0, 1500);
        if (!excerpt) { body.createDiv({ cls: "tps-empty", text: "Nota vacía" }); return; }
        if (!this.comp) return;
        await MarkdownRenderer.render(this.app, excerpt, body, file.path, this.comp);
        return;
      } catch (_) {
        body.setText("(sin vista previa)");
        return;
      }
    }
    if (file && ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif"].includes(file.extension)) {
      const img = body.createEl("img", { cls: "tps-img" });
      img.src = this.app.vault.getResourcePath(file);
      return;
    }
    const wrap = body.createDiv({ cls: "tps-other" });
    const big = wrap.createDiv({ cls: "tps-bigicon" });
    try { setIcon(big, leaf.view?.getIcon?.() || "file"); } catch (_) {}
    wrap.createDiv({ text: file ? file.path : (type || "Pestaña vacía") });
  }
};
