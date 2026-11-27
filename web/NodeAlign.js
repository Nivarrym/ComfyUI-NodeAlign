import { app } from "../../scripts/app.js";

// Nivarrym fork — toolbar is a single position:fixed overlay on document.body.
// It is never inserted into ComfyUI's menu DOM (the legacy .comfy-menu container
// is hidden/absent in modern frontends, which broke the original "attached" mode).

const STORAGE_KEY = "NodeAlignFullPosition";
const MARGIN = 8;

const icons = {
    bottom: `<svg viewBox="0 0 1170 1024"><path d="M1170.285714 987.428571a36.571429 36.571429 0 0 0-36.571428-36.571428H36.571429a36.571429 36.571429 0 0 0 0 73.142857h1097.142857a36.571429 36.571429 0 0 0 36.571428-36.571429z m-219.428571-146.285714v-512a36.571429 36.571429 0 0 0-36.571429-36.571428h-219.428571a36.571429 36.571429 0 0 0-36.571429 36.571428v512a36.571429 36.571429 0 0 0 36.571429 36.571429h219.428571a36.571429 36.571429 0 0 0 36.571429-36.571429z m-438.857143 0V36.571429a36.571429 36.571429 0 0 0-36.571429-36.571429h-219.428571a36.571429 36.571429 0 0 0-36.571429 36.571429v804.571428a36.571429 36.571429 0 0 0 36.571429 36.571429h219.428571a36.571429 36.571429 0 0 0 36.571429-36.571429z" fill="#666"/></svg>`,
    centerX: `<svg viewBox="0 0 1243 1024"><path d="M548.571429 472.356571h146.285714V231.643429a36.571429 36.571429 0 0 1 36.571428-36.571429h219.428572a36.571429 36.571429 0 0 1 36.571428 36.571429v240.713142h179.785143a39.643429 39.643429 0 0 1 0 79.286858H987.428571v240.713142a36.571429 36.571429 0 0 1-36.571428 36.571429h-219.428572a36.571429 36.571429 0 0 1-36.571428-36.571429V551.64571h-146.285714V950.857143a36.571429 36.571429 0 0 1-36.571429 36.571428H292.571429a36.571429 36.571429 0 0 1-36.571429-36.571428V551.643429H76.214857a39.643429 39.643429 0 1 1 0-79.286858H256V73.142857A36.571429 36.571429 0 0 1 292.571429 36.571429h219.428571a36.571429 36.571429 0 0 1 36.571429 36.571428v399.213714z" fill="#666"/></svg>`,
    centerY: `<svg viewBox="0 0 1024 1024"><path d="M477.312 576V448H266.688a32 32 0 0 1-32-32v-192a32 32 0 0 1 32-32h210.624V34.688a34.688 34.688 0 0 1 69.376 0V192h210.624a32 32 0 0 1 32 32v192a32 32 0 0 1-32 32H546.688v128H896a32 32 0 0 1 32 32v192a32 32 0 0 1-32 32H546.688v157.312a34.688 34.688 0 0 1-69.376 0V832H128a32 32 0 0 1-32-32v-192A32 32 0 0 1 128 576h349.312z" fill="#666"/></svg>`,
    left: `<svg viewBox="0 0 1024 1024"><path d="M96 0a32 32 0 0 1 32 32v960a32 32 0 0 1-64 0V32A32 32 0 0 1 96 0z m128 192h448a32 32 0 0 1 32 32v192a32 32 0 0 1-32 32h-448a32 32 0 0 1-32-32v-192a32 32 0 0 1 32-32z m0 384h704a32 32 0 0 1 32 32v192a32 32 0 0 1-32 32h-704a32 32 0 0 1-32-32v-192a32 32 0 0 1 32-32z" fill="#666"/></svg>`,
    right: `<svg viewBox="0 0 1024 1024"><path d="M928 0a32 32 0 0 1 32 32v960a32 32 0 0 1-64 0V32A32 32 0 0 1 928 0z m-576 192h448a32 32 0 0 1 32 32v192a32 32 0 0 1-32 32h-448a32 32 0 0 1-32-32v-192a32 32 0 0 1 32-32z m-256 384h704a32 32 0 0 1 32 32v192a32 32 0 0 1-32 32H96a32 32 0 0 1-32-32v-192A32 32 0 0 1 96 576z" fill="#666"/></svg>`,
    top: `<svg viewBox="0 0 1170 1024"><path d="M1170.285714 36.571429a36.571429 36.571429 0 0 1-36.571428 36.571428H36.571429a36.571429 36.571429 0 0 1 0-73.142857h1097.142857a36.571429 36.571429 0 0 1 36.571428 36.571429z m-219.428571 146.285714v512a36.571429 36.571429 0 0 1-36.571429 36.571428h-219.428571a36.571429 36.571429 0 0 1-36.571429-36.571428v-512a36.571429 36.571429 0 0 1 36.571429-36.571429h219.428571a36.571429 36.571429 0 0 1 36.571429 36.571429z m-438.857143 0v804.571428a36.571429 36.571429 0 0 1-36.571429 36.571429h-219.428571a36.571429 36.571429 0 0 1-36.571429-36.571429v-804.571428a36.571429 36.571429 0 0 1 36.571429-36.571429h219.428571a36.571429 36.571429 0 0 1 36.571429 36.571429z" fill="#666"/></svg>`,
    equalW: `<svg viewBox="0 0 1088 1024"><path d="M978.24 480a42.688 42.688 0 0 1-42.688 42.688H172.928a42.688 42.688 0 0 1-42.688-42.688V213.312c0-23.552 19.072-42.624 42.688-42.624h762.624c23.552 0 42.688 19.072 42.688 42.624V480z" fill="#666"/><path d="M256.96 734.144c0-14.08 11.456-25.6 25.6-25.6h543.36a25.6 25.6 0 0 1 0 51.2h-543.36a25.6 25.6 0 0 1-25.6-25.6z" fill="#666"/><path d="M136.64 745.216a12.8 12.8 0 0 1 0-22.144l184.192-106.368a12.8 12.8 0 0 1 19.2 11.072v212.736a12.8 12.8 0 0 1-19.2 11.072l-184.192-106.368zM971.84 745.216a12.8 12.8 0 0 0 0-22.144l-184.256-106.368a12.8 12.8 0 0 0-19.2 11.072v212.736a12.8 12.8 0 0 0 19.2 11.072l184.256-106.368z" fill="#666"/></svg>`,
    equalH: `<svg viewBox="0 0 1088 1024"><path d="M572.16 936a42.688 42.688 0 0 1-42.688-42.688V130.688c0-23.616 19.136-42.688 42.688-42.688h266.688c23.552 0 42.624 19.072 42.624 42.688v762.624a42.688 42.688 0 0 1-42.624 42.688H572.16z" fill="#666"/><path d="M318.016 214.72c14.08 0 25.6 11.456 25.6 25.6v543.36a25.6 25.6 0 1 1-51.2 0v-543.36c0-14.144 11.456-25.6 25.6-25.6z" fill="#666"/><path d="M306.944 94.4a12.8 12.8 0 0 1 22.144 0l106.368 184.192a12.8 12.8 0 0 1-11.072 19.2H211.648a12.8 12.8 0 0 1-11.072-19.2l106.368-184.192zM306.944 929.6a12.8 12.8 0 0 0 22.144 0l106.368-184.192a12.8 12.8 0 0 0-11.072-19.2H211.648a12.8 12.8 0 0 0-11.072 19.2l106.368 184.192z" fill="#666"/></svg>`,
    distX: `<svg viewBox="0 0 1024 1024"><path d="M96 0a32 32 0 0 1 32 32v960a32 32 0 0 1-64 0V32A32 32 0 0 1 96 0z m832 0a32 32 0 0 1 32 32v960a32 32 0 0 1-64 0V32A32 32 0 0 1 928 0zM384 800v-576a32 32 0 0 1 32-32h192a32 32 0 0 1 32 32v576a32 32 0 0 1-32 32h-192a32 32 0 0 1-32-32z" fill="#666"/></svg>`,
    distY: `<svg viewBox="0 0 1170 1024"><path d="M1170.285714 36.571429a36.571429 36.571429 0 0 1-36.571428 36.571428H36.571429a36.571429 36.571429 0 0 1 0-73.142857h1097.142857a36.571429 36.571429 0 0 1 36.571428 36.571429z m0 950.857142a36.571429 36.571429 0 0 1-36.571428 36.571429H36.571429a36.571429 36.571429 0 0 1 0-73.142857h1097.142857a36.571429 36.571429 0 0 1 36.571428 36.571428zM256 365.714286h658.285714a36.571429 36.571429 0 0 1 36.571429 36.571428v219.428572a36.571429 36.571429 0 0 1-36.571429 36.571428h-658.285714a36.571429 36.571429 0 0 1-36.571429-36.571428v-219.428572a36.571429 36.571429 0 0 1 36.571429-36.571428z" fill="#666"/></svg>`
};

const clamp = (v, min, max) => Math.max(min, Math.min(v, max));

const NodeAlignFull = {
    initialized: false,
    toolbar: null,
    containerEl: null,
    canvasEl: null,
    followRaf: null,
    lastLeft: null,
    lastTop: null,
    lastButtonsDisabled: undefined,
    suppressDblClickUntil: 0,
    dragState: { pointerId: null, startX: 0, startY: 0, origLeft: 0, origTop: 0, active: false },
    // Saved "free" position, stored as percentages of the graph container.
    position: { leftPct: 50, topPct: 10 },

    init() {
        if (this.initialized) return;
        this.waitForDom().then(() => {
            this.loadPosition();
            this.injectStyles();
            this.buildToolbar();
            this.refresh();
            this.bindShortcuts();
            this.initialized = true;
            this.startFollow();
            console.info("[NodeAlign] init", {
                displayMode: this.getSetting("NodeAlign.DisplayMode", "permanent"),
                positionMode: this.positionMode()
            });
        });
    },

    // Only the canvas is required now — the menu bar is never touched.
    waitForDom() {
        return new Promise(resolve => {
            const tick = () => {
                this.canvasEl = app.canvas?.canvas || document.querySelector("#graph-canvas");
                if (this.canvasEl) {
                    this.containerEl = this.canvasEl.closest("#graph-canvas-container") || this.canvasEl.parentElement;
                    resolve();
                    return;
                }
                requestAnimationFrame(tick);
            };
            tick();
        });
    },

    getSetting(key, fallback) {
        const v = app.ui?.settings?.getSettingValue?.(key);
        return v ?? fallback;
    },

    setSetting(key, value) {
        try {
            app.ui?.settings?.setSettingValue?.(key, value);
        } catch (err) {
            console.warn("[NodeAlign] setSetting failed", key, err);
        }
    },

    positionMode() {
        let mode = this.getSetting("NodeAlign.PositionMode", "absolute");
        // Migrate legacy values from the earlier fork revision.
        if (mode === "dock" || mode === "free") mode = "absolute";
        else if (mode === "selection") mode = "relative";
        return ["absolute", "relative"].includes(mode) ? mode : "absolute";
    },

    loadPosition() {
        this.position.leftPct = 50;
        this.position.topPct = 10;
        if (this.getSetting("NodeAlign.ResetPositionOnLoad", false) === true) {
            try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
            return;
        }
        if (this.getSetting("NodeAlign.RememberPosition", true) === false) return;
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch (err) { saved = {}; }
        if (typeof saved.leftPct === "number" && isFinite(saved.leftPct)) this.position.leftPct = saved.leftPct;
        if (typeof saved.topPct === "number" && isFinite(saved.topPct)) this.position.topPct = saved.topPct;
    },

    savePosition() {
        if (this.getSetting("NodeAlign.RememberPosition", true) === false) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ leftPct: this.position.leftPct, topPct: this.position.topPct }));
        } catch (err) {
            console.warn("[NodeAlign] savePosition failed", err);
        }
    },

    injectStyles() {
        if (document.getElementById("nodealign-full-style")) return;
        const style = document.createElement("style");
        style.id = "nodealign-full-style";
        style.textContent = `
            #nodealign-full-toolbar{position:fixed;display:none;align-items:center;gap:4px;padding:4px 6px;border-radius:6px;z-index:10000;white-space:nowrap;user-select:none;touch-action:none;pointer-events:auto;flex-wrap:nowrap;cursor:grab;box-shadow:0 2px 10px rgba(0,0,0,.35);}
            #nodealign-full-toolbar.dragging{cursor:grabbing;}
            .nodealign-btn{width:var(--nodealign-btn-size,25px);height:var(--nodealign-btn-size,25px);display:flex;align-items:center;justify-content:center;background-color:var(--nodealign-icon-bg);border:none;cursor:pointer;padding:0;border-radius:4px;transition:background-color .2s ease,transform .1s ease;flex-shrink:0;position:relative;overflow:hidden;}
            .nodealign-btn svg{width:66%;height:66%;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);}
            .nodealign-btn.disabled{opacity:.35;pointer-events:none;}
            .nodealign-divider{width:var(--nodealign-divider-w,3px);height:var(--nodealign-divider-h,15px);background:#666;border-radius:9px;flex-shrink:0;}
        `;
        document.head.appendChild(style);
    },

    buildToolbar() {
        if (this.toolbar) return;

        this.toolbar = document.createElement("div");
        this.toolbar.id = "nodealign-full-toolbar";
        this.toolbar.title = "NodeAlign — drag to reposition, double-click to reset";

        const addBtn = (id, icon, action, title) => {
            const el = document.createElement("button");
            el.className = "nodealign-btn";
            el.id = id;
            el.title = title || "";
            el.innerHTML = icon;
            el.addEventListener("click", action);
            const iconBg = () => this.getSetting("NodeAlign.NodeAlignIconBackgroundColor", "2a2a2a") || "2a2a2a";
            el.addEventListener("mouseover", () => el.style.backgroundColor = this.adjustColor(iconBg(), 60));
            el.addEventListener("mouseout", () => el.style.backgroundColor = `#${iconBg()}`);
            el.addEventListener("mousedown", () => el.style.transform = "scale(0.95)");
            el.addEventListener("mouseup", () => el.style.transform = "");
            el.addEventListener("mouseleave", () => el.style.transform = "");
            this.toolbar.appendChild(el);
        };

        const addDivider = () => {
            const div = document.createElement("div");
            div.className = "nodealign-divider";
            this.toolbar.appendChild(div);
        };

        addBtn("align-left", icons.left, () => this.align("left"), "Align Left");
        addBtn("align-centerY", icons.centerY, () => this.align("centerY"), "Align Center Vertically");
        addBtn("align-right", icons.right, () => this.align("right"), "Align Right");
        addDivider();
        addBtn("align-top", icons.top, () => this.align("top"), "Align Top");
        addBtn("align-centerX", icons.centerX, () => this.align("centerX"), "Align Center Horizontally");
        addBtn("align-bottom", icons.bottom, () => this.align("bottom"), "Align Bottom");
        addDivider();
        addBtn("equal-w", icons.equalW, () => this.equal("w"), "Equal Width (matches first selected node)");
        addBtn("equal-h", icons.equalH, () => this.equal("h"), "Equal Height (matches first selected node)");
        addDivider();
        addBtn("dist-x", icons.distX, () => this.distribute("x"), "Horizontal Distribution");
        addBtn("dist-y", icons.distY, () => this.distribute("y"), "Vertical Distribution");

        document.body.appendChild(this.toolbar);

        // Dragging: the whole toolbar body is draggable (buttons excluded).
        this.toolbar.addEventListener("pointerdown", e => this.onDragStart(e));
        this.toolbar.addEventListener("pointermove", e => this.onDragging(e));
        this.toolbar.addEventListener("pointerup", e => this.onDragEnd(e));
        this.toolbar.addEventListener("pointercancel", e => this.onDragEnd(e));
        this.toolbar.addEventListener("lostpointercapture", () => this.onDragEnd(null));
        this.toolbar.addEventListener("dblclick", e => {
            if (e.target.closest(".nodealign-btn")) return;
            if (Date.now() < this.suppressDblClickUntil) return; // just finished a drag
            this.resetPosition();
        });
        window.addEventListener("blur", () => this.onDragEnd(null));
    },

    adjustColor(hex, delta) {
        const c = (hex || "000000").replace("#", "").padEnd(6, "0");
        const r = parseInt(c.slice(0, 2), 16);
        const g = parseInt(c.slice(2, 4), 16);
        const b = parseInt(c.slice(4, 6), 16);
        const bright = 0.299 * r + 0.587 * g + 0.114 * b;
        const adj = bright > 127 ? -delta : delta;
        return `#${[r, g, b].map(v => clamp(v + adj, 0, 255).toString(16).padStart(2, "0")).join("")}`;
    },

    rgbaFromHex(hex, alpha) {
        const c = (hex || "000000").replace("#", "").padEnd(6, "0").slice(0, 6);
        const r = parseInt(c.slice(0, 2), 16);
        const g = parseInt(c.slice(2, 4), 16);
        const b = parseInt(c.slice(4, 6), 16);
        if ([r, g, b].some(v => isNaN(v))) return `rgba(27, 27, 27, ${alpha})`;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    },

    getSelectedNodes() {
        const canvas = app.canvas;
        if (!canvas) return [];
        let items = null;
        try {
            // Modern API first, legacy fallback.
            items = canvas.selectedItems || canvas.selected_nodes || null;
        } catch (err) {
            items = null;
        }
        if (!items) return [];
        const out = [];
        if (items instanceof Set) out.push(...items);
        else if (items instanceof Map) out.push(...items.values());
        else if (Array.isArray(items)) out.push(...items);
        else if (typeof items === "object") out.push(...Object.values(items));
        return out.filter(n => n && n.pos && n.size && typeof n.computeSize === "function");
    },

    // ---- Actions -----------------------------------------------------------

    // Wrap a batch of node mutations so ComfyUI's change tracker captures one
    // undo step for the whole operation.
    withUndo(fn) {
        const g = app.graph;
        try { g.beforeChange?.(); } catch (err) { /* ignore */ }
        try {
            fn();
        } finally {
            try { g.afterChange?.(); } catch (err) { /* ignore */ }
        }
    },

    redraw(nodes) {
        for (const n of nodes || []) {
            try { n.setDirty?.(true, true); } catch (err) { /* ignore */ }
        }
        try { app.canvas?.setDirty?.(true, true); } catch (err) { /* ignore */ }
        try { app.graph?.setDirtyCanvas?.(true, true); } catch (err) { /* ignore */ }
    },

    align(mode) {
        const nodes = this.getSelectedNodes();
        if (nodes.length < 2) return;
        const xs = nodes.map(n => n.pos[0]);
        const ys = nodes.map(n => n.pos[1]);
        const ws = nodes.map(n => n.size[0]);
        const hs = nodes.map(n => n.size[1]);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs.map((x, i) => x + ws[i]));
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys.map((y, i) => y + hs[i]));
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2;
        this.withUndo(() => {
            for (let i = 0; i < nodes.length; i++) {
                let x = xs[i];
                let y = ys[i];
                switch (mode) {
                    case "left": x = minX; break;
                    case "right": x = maxX - ws[i]; break;
                    case "top": y = minY; break;
                    case "bottom": y = maxY - hs[i]; break;
                    case "centerX": x = cx - ws[i] / 2; break;
                    case "centerY": y = cy - hs[i] / 2; break;
                }
                nodes[i].setPos(x, y);
            }
        });
        this.redraw(nodes);
    },

    equal(axis) {
        const nodes = this.getSelectedNodes();
        if (nodes.length < 2) return;
        const idx = axis === "w" ? 0 : 1;
        const ref = nodes[0].size[idx];
        this.withUndo(() => {
            for (const n of nodes) {
                if (n.size[idx] === ref) continue;
                const s = [n.size[0], n.size[1]];
                s[idx] = ref;
                n.size = s; // setter triggers onResize so widgets relayout
            }
        });
        this.redraw(nodes);
    },

    distribute(axis) {
        const nodes = this.getSelectedNodes();
        if (nodes.length < 2) {
            console.info("[NodeAlign] Distribution skipped: need 2+ nodes");
            return;
        }
        const idx = axis === "x" ? 0 : 1;
        const sorted = [...nodes].sort((a, b) => a.pos[idx] - b.pos[idx]);
        const min = sorted[0].pos[idx];
        const max = Math.max(...sorted.map(n => n.pos[idx] + n.size[idx]));
        const total = sorted.reduce((s, n) => s + n.size[idx], 0);
        const gap = (max - min - total) / (sorted.length - 1);
        const targets = new Map();
        let cursor = min;
        for (const n of sorted) {
            targets.set(n, cursor);
            cursor += n.size[idx] + gap;
        }
        this.withUndo(() => {
            for (const n of sorted) {
                const p = [n.pos[0], n.pos[1]];
                p[idx] = targets.get(n);
                n.setPos(p[0], p[1]);
            }
        });
        console.info("[NodeAlign] Distribution", { axis, nodes: sorted.length, gap: Math.round(gap * 100) / 100 });
        this.redraw(sorted);
    },

    // ---- Visibility & positioning ------------------------------------------

    updateDisplay() {
        if (!this.toolbar) return;
        const mode = this.getSetting("NodeAlign.DisplayMode", "permanent");
        const count = this.getSelectedNodes().length;
        const visible = !this.isModalOpen() && (mode === "permanent" || (mode === "on-select" && count >= 1));
        this.toolbar.style.display = visible ? "flex" : "none";
        this.updateButtonsDisabled(count);
        this.lastLeft = null;
        this.lastTop = null;
    },

    // The toolbar is a body-level fixed overlay, so without this it would draw
    // on top of ComfyUI modal dialogs (settings, manager, etc.). Hide it while
    // any modal is open and let the rAF tick bring it back afterwards.
    isModalOpen() {
        try {
            const dialog = document.querySelector('[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]');
            if (dialog) {
                const r = dialog.getBoundingClientRect();
                if (r.width > 0 && r.height > 0) return true;
            }
            const mask = document.querySelector(".p-dialog-mask, .p-overlay-mask");
            if (mask) {
                const r = mask.getBoundingClientRect();
                if (r.width > 0 && r.height > 0) return true;
            }
        } catch (err) { /* ignore */ }
        return false;
    },

    updateButtonsDisabled(count) {
        const disabled = count < 2;
        if (disabled === this.lastButtonsDisabled) return;
        this.lastButtonsDisabled = disabled;
        this.toolbar.querySelectorAll(".nodealign-btn").forEach(b => b.classList.toggle("disabled", disabled));
    },

    applyAppearance() {
        if (!this.toolbar) return;
        const bg = this.getSetting("NodeAlign.NodeAlignBackgroundColor", "1b1b1b") || "1b1b1b";
        const opacity = clamp(Number(this.getSetting("NodeAlign.NodeAlignBackgroundOpacity", 70)) || 0, 0, 100) / 100;
        const iconBg = this.getSetting("NodeAlign.NodeAlignIconBackgroundColor", "2a2a2a") || "2a2a2a";
        const iconColor = this.getSetting("NodeAlign.NodeAlignIconColor", "e0e0e0") || "e0e0e0";
        const dividerColor = this.getSetting("NodeAlign.NodeAlignDividerColor", "666") || "666";
        this.toolbar.style.background = this.rgbaFromHex(bg, opacity);
        this.toolbar.style.setProperty("--nodealign-icon-bg", `#${iconBg}`);
        this.toolbar.querySelectorAll(".nodealign-btn").forEach(b => b.style.backgroundColor = `#${iconBg}`);
        this.toolbar.querySelectorAll(".nodealign-btn svg path").forEach(p => p.setAttribute("fill", `#${iconColor}`));
        this.toolbar.querySelectorAll(".nodealign-divider").forEach(d => d.style.background = `#${dividerColor}`);
    },

    applyLayoutSettings() {
        if (!this.toolbar) return;
        const size = Number(this.getSetting("NodeAlign.ButtonSize", 25)) || 25;
        const dividerH = Math.round(size * 0.6);
        const dividerW = Math.max(2, Math.round(size * 0.13));
        this.toolbar.style.setProperty("--nodealign-btn-size", `${size}px`);
        this.toolbar.style.setProperty("--nodealign-divider-h", `${dividerH}px`);
        this.toolbar.style.setProperty("--nodealign-divider-w", `${dividerW}px`);
    },

    // Re-apply all settings and force one position pass.
    refresh() {
        if (!this.toolbar) return;
        this.applyAppearance();
        this.applyLayoutSettings();
        this.lastLeft = null;
        this.lastTop = null;
        this.lastButtonsDisabled = undefined;
        this.updateDisplay();
    },

    containerRect() {
        return this.containerEl ? this.containerEl.getBoundingClientRect() : null;
    },

    // Current graph zoom. Offsets in Selection-Relative mode are stored in
    // relative/canvas units, so they are multiplied by this to get screen px.
    canvasScale() {
        const scale = Number(app.canvas?.ds?.scale);
        return isFinite(scale) && scale > 0 ? scale : 1;
    },

    // Canvas (world) coordinates -> client (viewport) coordinates.
    // LiteGraph maps graph coords as (x + ds.offset) * ds.scale relative to the
    // canvas element, so both the offset and the scale must be applied, in that
    // order. Prefer ComfyUI's own conversion (it also handles the element rect).
    toClient(x, y) {
        const canvas = app.canvas;
        const ds = canvas?.ds;
        if (!ds || !this.canvasEl) return null;
        const rect = this.canvasEl.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return null;
        try {
            if (typeof app.canvasPosToClientPos === "function") {
                const p = app.canvasPosToClientPos([x, y]);
                if (p && isFinite(p[0]) && isFinite(p[1])) return [p[0], p[1]];
            }
        } catch (err) { /* positionConversion only exists after app.setup() */ }
        return [
            rect.left + (x + ds.offset[0]) * ds.scale,
            rect.top + (y + ds.offset[1]) * ds.scale
        ];
    },

    // Unclamped base position for Selection-Relative mode: toolbar centered on the
    // midpoint of the selection's top border, above the selection (flipped below
    // when there is no room). Returns {left, top} in client coordinates or null.
    selectionBasePosition(nodes, tbW, tbH) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        for (const n of nodes) {
            // node.boundingRect is the drawn box in graph coordinates and already
            // includes the title bar above the node body (pos is the body top).
            const br = n.boundingRect;
            let x = n.pos[0], y = n.pos[1], w = n.size[0], h = n.size[1];
            if (br && br.length >= 4 && isFinite(br[0]) && isFinite(br[1]) && br[2] > 0 && br[3] > 0) {
                x = br[0]; y = br[1]; w = br[2]; h = br[3];
            }
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x + w > maxX) maxX = x + w;
            if (y + h > maxY) maxY = y + h;
        }
        const cx = (minX + maxX) / 2;
        const anchorTop = this.toClient(cx, minY);
        if (!anchorTop) return null;
        let top = anchorTop[1] - tbH - MARGIN;
        const cr = this.containerRect();
        if (cr && top < cr.top + MARGIN / 2) {
            const anchorBottom = this.toClient(cx, maxY);
            if (anchorBottom) top = anchorBottom[1] + MARGIN;
        }
        return { left: anchorTop[0] - tbW / 2, top };
    },

    // Returns {left, top} in client coordinates for the current position mode,
    // or null if no sensible position can be computed.
    computePosition(nodes) {
        const mode = this.positionMode();
        const cr = this.containerRect();
        const rect = this.toolbar.getBoundingClientRect();
        const tbW = rect.width;
        const tbH = rect.height;
        if (tbW <= 0 || tbH <= 0) return null;

        const clampBox = (left, top) => {
            let l = clamp(left, 0, Math.max(0, window.innerWidth - tbW));
            let t = clamp(top, 0, Math.max(0, window.innerHeight - tbH));
            if (cr) {
                l = clamp(l, cr.left + MARGIN / 2, cr.right - tbW - MARGIN / 2);
                t = clamp(t, cr.top + MARGIN / 2, cr.bottom - tbH - MARGIN / 2);
            }
            return { left: l, top: t };
        };

        // In Selection-Relative mode the toolbar is horizontally centered on the
        // selection's top border and shifted vertically by the offset setting.
        // The offset is stored in relative (canvas) units and scales with zoom,
        // so the toolbar keeps the same position relative to the nodes.
        if (mode === "relative" && nodes.length > 0) {
            const base = this.selectionBasePosition(nodes, tbW, tbH);
            if (base) {
                const offY = (Number(this.getSetting("NodeAlign.SelectionOffsetY", 0)) || 0) * this.canvasScale();
                return clampBox(base.left, base.top + offY);
            }
        }

        // Screen-Absolute mode: the last dragged position (container %).
        if (mode === "absolute" && cr) {
            const left = cr.left + (this.position.leftPct / 100) * cr.width - tbW / 2;
            const top = cr.top + (this.position.topPct / 100) * cr.height;
            return clampBox(left, top);
        }

        // Fallback (also: relative mode with no selection): top-center of the graph.
        if (cr) return clampBox(cr.left + cr.width / 2 - tbW / 2, cr.top + MARGIN / 2);
        return { left: (window.innerWidth - tbW) / 2, top: MARGIN };
    },

    applyLeftTop(left, top) {
        if (!this.toolbar) return;
        if (left === this.lastLeft && top === this.lastTop) return;
        this.lastLeft = left;
        this.lastTop = top;
        this.toolbar.style.left = `${left}px`;
        this.toolbar.style.top = `${top}px`;
    },

    // rAF loop: keeps visibility and position in sync with selection,
    // pan/zoom and window/container resizes. Cheap enough to always run.
    startFollow() {
        if (this.followRaf) return;
        const loop = () => {
            this.followRaf = null;
            try {
                this.tick();
            } catch (err) {
                console.error("[NodeAlign] tick error", err);
            }
            this.followRaf = requestAnimationFrame(loop);
        };
        this.followRaf = requestAnimationFrame(loop);
    },

    tick() {
        if (!this.initialized || !this.toolbar) return;
        const displayMode = this.getSetting("NodeAlign.DisplayMode", "permanent");
        const nodes = this.getSelectedNodes();
        const visible = !this.isModalOpen() && (displayMode === "permanent" || (displayMode === "on-select" && nodes.length >= 1));

        const wantDisplay = visible ? "flex" : "none";
        if (this.toolbar.style.display !== wantDisplay) {
            this.toolbar.style.display = wantDisplay;
            this.lastLeft = null;
            this.lastTop = null;
            this.updateButtonsDisabled(nodes.length);
            if (!visible) return;
        }
        this.updateButtonsDisabled(nodes.length);

        if (this.dragState.active) return; // dragging owns the position
        const pos = this.computePosition(nodes);
        if (!pos) return;
        this.applyLeftTop(Math.round(pos.left * 100) / 100, Math.round(pos.top * 100) / 100);
    },

    // ---- Dragging -----------------------------------------------------------

    onDragStart(e) {
        if (e.button !== 0) return;
        if (e.target.closest(".nodealign-btn")) return;
        e.preventDefault();
        const rect = this.toolbar.getBoundingClientRect();
        this.dragState = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            origLeft: rect.left,
            origTop: rect.top,
            active: false
        };
        try { this.toolbar.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    },

    onDragging(e) {
        const d = this.dragState;
        if (d.pointerId === null || e.pointerId !== d.pointerId) return;
        const dx = e.clientX - d.startX;
        const dy = e.clientY - d.startY;
        if (!d.active) {
            // Movement threshold so plain clicks / double-clicks are unaffected.
            if (Math.hypot(dx, dy) < 3) return;
            d.active = true;
            this.toolbar.classList.add("dragging");
        }
        const rect = this.toolbar.getBoundingClientRect();

        // Selection-Relative mode: the toolbar only follows the pointer
        // vertically; its X always stays on the selection anchor.
        if (this.positionMode() === "relative") {
            const nodes = this.getSelectedNodes();
            const base = nodes.length > 0 ? this.selectionBasePosition(nodes, rect.width, rect.height) : null;
            if (base) {
                const left = clamp(base.left, 0, Math.max(0, window.innerWidth - rect.width));
                const top = clamp(d.origTop + dy, 0, Math.max(0, window.innerHeight - rect.height));
                this.lastLeft = null;
                this.lastTop = null;
                this.applyLeftTop(left, top);
                return;
            }
        }

        const left = clamp(d.origLeft + dx, 0, Math.max(0, window.innerWidth - rect.width));
        const top = clamp(d.origTop + dy, 0, Math.max(0, window.innerHeight - rect.height));
        this.lastLeft = null;
        this.lastTop = null;
        this.applyLeftTop(left, top);
    },

    onDragEnd(e) {
        const d = this.dragState;
        if (d.pointerId === null) return;
        if (e && e.pointerId !== d.pointerId) return;
        if (e) {
            try { this.toolbar.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        }
        const wasActive = d.active;
        this.dragState = { pointerId: null, startX: 0, startY: 0, origLeft: 0, origTop: 0, active: false };
        this.toolbar.classList.remove("dragging");
        if (!wasActive) return;
        this.suppressDblClickUntil = Date.now() + 300;

        const rect = this.toolbar.getBoundingClientRect();

        if (this.positionMode() === "relative") {
            // Selection-Relative mode: dragging is vertical-only and the drop
            // is stored as a vertical offset in relative (canvas) units, so it
            // survives zoom changes.
            const nodes = this.getSelectedNodes();
            const base = nodes.length > 0 ? this.selectionBasePosition(nodes, rect.width, rect.height) : null;
            if (base) {
                const offY = (rect.top - base.top) / this.canvasScale();
                this.setSetting("NodeAlign.SelectionOffsetY", clamp(Math.round(offY), -5000, 5000));
            }
            // No selection at drop time: keep the current offsets.
            return;
        }

        // Screen-Absolute mode: commit the drop as a position relative to the graph container.
        const cr = this.containerRect();
        if (cr && cr.width > 0 && cr.height > 0) {
            this.position.leftPct = clamp(((rect.left + rect.width / 2) - cr.left) / cr.width * 100, 0, 100);
            this.position.topPct = clamp((rect.top - cr.top) / cr.height * 100, 0, 100);
        }
        this.savePosition();
    },

    resetPosition() {
        this.position.leftPct = 50;
        this.position.topPct = 10;
        this.savePosition();
        this.setSetting("NodeAlign.SelectionOffsetY", 0);
        this.setSetting("NodeAlign.PositionMode", "absolute");
    },

    // ---- Shortcuts ----------------------------------------------------------

    bindShortcuts() {
        document.addEventListener("keydown", e => {
            if (!e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
            // Do not steal keys while typing in widgets or a dialog is open.
            const t = e.target;
            if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
            if (this.isModalOpen() || document.querySelector(".comfyui-dialog, .comfyui-lightbox, [role='dialog'][aria-modal='true']")) return;
            if (!this.getSetting("NodeAlign.EnableAlignmentShortcuts", true)) return;
            if (this.getSelectedNodes().length < 2) return;
            const key = e.key.toLowerCase();
            if (!["w", "a", "s", "d", "v", "h"].includes(key)) return;
            e.preventDefault();
            if (key === "w") this.align("top");
            else if (key === "a") this.align("left");
            else if (key === "s") this.align("bottom");
            else if (key === "d") this.align("right");
            else if (key === "v") this.distribute("y");
            else if (key === "h") this.distribute("x");
        });
    }
};

app.registerExtension({
    name: "NodeAlign.NodeAlignFull",
    init() {
        NodeAlignFull.init();
        window.NodeAlignFull = NodeAlignFull;
    }
});
