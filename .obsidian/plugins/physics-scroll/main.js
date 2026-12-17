const { Plugin, PluginSettingTab, Setting } = require("obsidian");

const DEFAULTS = { stiffness: 170, damping: 26, speed: 1.0 };
// Dentro de estos elementos la rueda tiene otro significado (zoom/pan): no tocar.
const IGNORE = ".canvas-wrapper, .graph-view, .excalidraw, .view-content canvas, .cm-editor .cm-gutters";

module.exports = class PhysicsScroll extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULTS, await this.loadData());
    this.states = new WeakMap();
    this.active = new Set();
    this.raf = 0;
    this.last = 0;

    this.onWheel = this.onWheel.bind(this);
    this.tick = this.tick.bind(this);

    this.attach(document);
    this.registerEvent(this.app.workspace.on("window-open", (_w, win) => this.attach(win.document)));
    this.addSettingTab(new Tab(this.app, this));
  }

  attach(doc) {
    this.registerDomEvent(doc, "wheel", this.onWheel, { passive: false, capture: true });
  }

  onunload() { cancelAnimationFrame(this.raf); this.active.clear(); }

  /** Primer ancestro con scroll real en la dirección pedida. */
  findScroller(node, axis, delta) {
    const y = axis === "y";
    for (let el = node; el && el.nodeType === 1; el = el.parentElement) {
      const cs = getComputedStyle(el);
      const ov = y ? cs.overflowY : cs.overflowX;
      if (ov !== "auto" && ov !== "scroll") continue;
      const max = y ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
      if (max < 2) continue;
      const st = this.states.get(el);
      const cur = st ? st[axis].target : (y ? el.scrollTop : el.scrollLeft);
      if ((delta < 0 && cur > 0) || (delta > 0 && cur < max)) return el;
    }
    return null;
  }

  onWheel(e) {
    if (e.ctrlKey || e.defaultPrevented || e.target.closest?.(IGNORE)) return;
    let dx = e.deltaX, dy = e.deltaY;
    if (e.deltaMode === 1) { dx *= 40; dy *= 40; }
    else if (e.deltaMode === 2) { dx *= e.view.innerWidth; dy *= e.view.innerHeight; }
    if (e.shiftKey && !dx) { dx = dy; dy = 0; }

    const axis = Math.abs(dy) >= Math.abs(dx) ? "y" : "x";
    const delta = (axis === "y" ? dy : dx) * this.settings.speed;
    if (!delta) return;

    const el = this.findScroller(e.target, axis, delta);
    if (!el) return;
    e.preventDefault();

    let st = this.states.get(el);
    if (!st) {
      st = { x: { pos: el.scrollLeft, target: el.scrollLeft, v: 0, set: el.scrollLeft },
             y: { pos: el.scrollTop,  target: el.scrollTop,  v: 0, set: el.scrollTop } };
      this.states.set(el, st);
    }
    const a = st[axis];
    // Si algo externo movió el scroll (barra, teclado, "ir a línea"), resincronizar.
    const real = axis === "y" ? el.scrollTop : el.scrollLeft;
    if (Math.abs(real - a.set) > 2) { a.pos = a.target = a.set = real; a.v = 0; }

    const max = axis === "y" ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
    a.target = Math.max(0, Math.min(max, a.target + delta));
    this.active.add(el);
    if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.tick); }
  }

  tick(now) {
    // dt acotado y subpasos fijos => integración estable aunque caiga el framerate
    let dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    const { stiffness: k, damping: c } = this.settings;
    const steps = Math.max(1, Math.ceil(dt / 0.004)), h = dt / steps;

    for (const el of this.active) {
      const st = this.states.get(el);
      let moving = false;
      for (const axis of ["x", "y"]) {
        const a = st[axis];
        const real = axis === "y" ? el.scrollTop : el.scrollLeft;
        if (Math.abs(real - a.set) > 2) { a.pos = a.target = a.set = real; a.v = 0; continue; }
        for (let i = 0; i < steps; i++) {      // resorte amortiguado, Euler semi-implícito
          a.v += (k * (a.target - a.pos) - c * a.v) * h;
          a.pos += a.v * h;
        }
        if (Math.abs(a.target - a.pos) < 0.25 && Math.abs(a.v) < 2) { a.pos = a.target; a.v = 0; }
        else moving = true;
        if (axis === "y") el.scrollTop = a.pos; else el.scrollLeft = a.pos;
        a.set = axis === "y" ? el.scrollTop : el.scrollLeft;
      }
      if (!moving) this.active.delete(el);
    }
    this.raf = this.active.size ? requestAnimationFrame(this.tick) : 0;
  }
};

class Tab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  display() {
    const { containerEl: c } = this; c.empty();
    const s = this.plugin.settings;
    const slider = (name, desc, key, min, max, step) =>
      new Setting(c).setName(name).setDesc(desc)
        .addSlider(sl => sl.setLimits(min, max, step).setValue(s[key]).setDynamicTooltip()
          .onChange(async v => { s[key] = v; await this.plugin.saveData(s); }))
        .addExtraButton(b => b.setIcon("reset").setTooltip("Restaurar")
          .onClick(async () => { s[key] = DEFAULTS[key]; await this.plugin.saveData(s); this.display(); }));
    slider("Rigidez", "Más alto = el scroll alcanza el destino más rápido.", "stiffness", 40, 400, 5);
    slider("Amortiguación", "Más bajo = más rebote/inercia. Más alto = más seco.", "damping", 8, 60, 1);
    slider("Velocidad", "Multiplicador de la distancia por cada tick de rueda.", "speed", 0.3, 3, 0.1);
  }
}
