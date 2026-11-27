# ComfyUI-NodeAlign (Nivarrym Fork)

A fork of [ComfyUI-NodeAlign](https://github.com/1038lab/ComfyUI-NodeAlign) by **1038lab** (itself based on Tenney95's NodeAligner), maintained by **Nivarrym**.

## What changed in this fork

The upstream toolbar no longer worked with modern ComfyUI frontends (1.5x): it injected itself into the legacy `.comfy-menu` container, which is hidden/absent in current builds — so the "attached" mode rendered invisibly, the toolbar effectively only ever showed at the top of the graph window, and drag-to-attach could never trigger. This fork rewrites the toolbar plumbing:

- **Toolbar is a standalone `position:fixed` overlay** appended to `document.body`. It is never inserted into ComfyUI's menu DOM, and the global CSS override of `.comfy-menu`/`.comfyui-menu` is removed.
- **Two placement modes** (`NodeAlign.PositionMode` setting):
  - **Screen Absolute** (default) — stays where you last dragged it; position is saved relative to the graph container (percentages), so it survives window resizes.
  - **Selection-Relative** — hovers at the midpoint of the current selection's top border (above it, flipping below when there is no room) plus the Selection Offset X/Y settings, and stays attached while you pan/zoom.
- **Fixed dragging** — the whole toolbar body is now draggable (not just the 3 px divider bars) using pointer events with capture, a movement threshold, and cleanup on pointer cancel / window blur. Dragging in Screen Absolute mode stores the new screen position; dragging in Selection-Relative mode writes the offset settings. Double-clicking the toolbar resets placement, position and offsets.
- **Selection-based display** — "Show on Node Selection" now uses `canvas.selectedItems` (with a `selected_nodes` fallback), shows the toolbar from 1 selected node (buttons dim with fewer than 2), and reacts to live selection changes.
- **Selection-Relative placement with offsets** — in Selection-Relative mode the toolbar hovers at the midpoint of the selection's top border (above the selection, flipping below when there is no room), shifted by the **Selection-Relative Offset X/Y** settings (screen px). Drag-and-drop in this mode writes those offset settings, so the preferred placement persists.
- **More shortcuts** — `Shift+V` distributes the selection vertically, `Shift+H` horizontally.
- **Reliable node mutations** — alignment/equal-size/distribution use `node.setPos()` / the `node.size` setter (so widgets re-layout via `onResize`) and are wrapped in `graph.beforeChange()` / `graph.afterChange()` so each action is a single undo step.
- **Settings cleanup** — removed the dead `AlwaysOnTopMode` (`applyAlwaysOnTop` didn't exist) and `KayNodeAlignmentManager` references; `ResetPositionOnLoad` and `RememberPosition` are now actually honoured; defaults are consistent across both files; `Shift+WASD` no longer fires while typing in text fields or with a dialog open.

All original features (align left/center/right/top/bottom, equal width/height, horizontal/vertical distribution, `Shift+WASD` shortcuts, colors/opacity/button size) are unchanged.

## Settings

- **Display Mode**: `Permanent` / `Show on Node Selection` / `Disabled`
- **Toolbar Placement**: `Screen Absolute (drag-and-drop)` / `Selection-Relative (drag-and-drop sets offsets)`
- **Selection-Relative Offset X / Y** (screen px, from the midpoint of the selection's top border)
- **Remember Toolbar Position** / **Always Reset Toolbar Position on Load**
- **Enable Quick Alignment Shortcuts**: `Shift+WASD` aligns (Up/Left/Down/Right), `Shift+V` distributes vertically, `Shift+H` distributes horizontally
- **Button Size**, **Background Color/Opacity**, **Icon Background/Color**, **Divider Color**

## Credits

- Original node pack: [1038lab/ComfyUI-NodeAlign](https://github.com/1038lab/ComfyUI-NodeAlign)
- Based on the original NodeAligner by [Tenney95](https://github.com/Tenney95/ComfyUI-NodeAligner)
- Fork maintained by **Nivarrym**

## License

GPL-3.0 (unchanged from the original pack).
