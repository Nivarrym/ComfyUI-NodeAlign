import { app } from "../../scripts/app.js";

const refresh = () => {
    if (window.NodeAlignFull) window.NodeAlignFull.refresh();
};

const nodeAlignSettings = [
    {
        id: "NodeAlign.DisplayMode",
        name: "Toolbar Visibility (when to show it)",
        type: "combo",
        options: [
            { value: "permanent", text: "Permanent" },
            { value: "on-select", text: "Show on Node Selection" },
            { value: "disabled", text: "Disabled" }
        ],
        defaultValue: "permanent",
        category: ["☲ NodeAlign", "NodeAlignment", "Visibility"],
        tooltip: "Controls WHEN the alignment toolbar is visible. It does not control where the toolbar is placed — use Toolbar Placement for that.",
        onChange: refresh
    },
    {
        id: "NodeAlign.PositionMode",
        name: "Toolbar Placement (where it appears)",
        type: "combo",
        options: [
            { value: "absolute", text: "Screen Absolute (drag-and-drop)" },
            { value: "relative", text: "Selection-Relative (drag moves it vertically only)" }
        ],
        defaultValue: "absolute",
        category: ["☲ NodeAlign", "NodeAlignment", "Placement"],
        tooltip: "WHERE the alignment toolbar is placed.\nScreen Absolute: stays at the screen position where you last dragged it.\nSelection-Relative: hovers above the midpoint of the selection, shifted by the Selection-Relative Offset X/Y settings. In this mode dragging the toolbar only changes its vertical position; the vertical offset is saved in relative (canvas) units and scales with zoom, so it stays put relative to the nodes.\nDouble-clicking the toolbar resets placement, position and offsets.",
        onChange: refresh
    },
    {
        id: "NodeAlign.SelectionOffsetX",
        name: "Selection-Relative Offset X (relative units)",
        type: "slider",
        defaultValue: 0,
        attrs: { min: -5000, max: 5000, step: 1 },
        category: ["☲ NodeAlign", "NodeAlignment", "SelectionOffsetX"],
        tooltip: "Horizontal offset of the toolbar from the midpoint of the selected nodes' top border, in relative (canvas) units. Only used in Selection-Relative placement; change it here — dragging the toolbar is vertical-only.",
        onChange: refresh
    },
    {
        id: "NodeAlign.SelectionOffsetY",
        name: "Selection-Relative Offset Y (relative units)",
        type: "slider",
        defaultValue: 0,
        attrs: { min: -5000, max: 5000, step: 1 },
        category: ["☲ NodeAlign", "NodeAlignment", "SelectionOffsetY"],
        tooltip: "Vertical offset of the toolbar from the midpoint of the selected nodes' top border, in relative (canvas) units. Only used in Selection-Relative placement; dragging the toolbar vertically updates this setting.",
        onChange: refresh
    },
    {
        id: "NodeAlign.RememberPosition",
        name: "Remember Toolbar Position",
        type: "boolean",
        defaultValue: true,
        category: ["☲ NodeAlign", "NodeAlignment", "RememberPosition"],
        tooltip: "Save the last dragged toolbar position and restore it on the next load."
    },
    {
        id: "NodeAlign.ResetPositionOnLoad",
        name: "Always Reset Toolbar Position on Load",
        type: "boolean",
        defaultValue: false,
        category: ["☲ NodeAlign", "NodeAlignment", "ResetPositionOnLoad"],
        tooltip: "If enabled, the saved toolbar position is discarded on each load and the toolbar starts docked."
    },
    {
        id: "NodeAlign.EnableAlignmentShortcuts",
        name: "Enable Shift+WASD for Quick Alignment (Up/Left/Down/Right)",
        type: "boolean",
        defaultValue: true,
        category: ["☲ NodeAlign", "NodeAlignment", "Shortcuts"],
        tooltip: "Quick align shortcut \nShift+W (Up ↑) \nShift+A (Left ←) \nShift+S (Down ↓) \nShift+D (Right →) \nalign selected nodes. \nShift+V distributes them vertically, Shift+H horizontally. \nIgnored while typing in a text field or a dialog is open."
    },
    {
        id: "NodeAlign.ButtonSize",
        name: "Toolbar Button Size (px)",
        type: "slider",
        defaultValue: 25,
        attrs: { min: 18, max: 48, step: 1 },
        category: ["☲ NodeAlign", "NodeAlignment", "Layout"],
        onChange: refresh
    },
    {
        id: "NodeAlign.NodeAlignBackgroundOpacity",
        name: "Node Alignment Toolbar Background Opacity",
        type: "slider",
        defaultValue: 70,
        attrs: { min: 0, max: 100, step: 1 },
        category: ["☲ NodeAlign", "NodeAlignment", "BackgroundOpacity"],
        onChange: refresh
    },
    {
        id: "NodeAlign.NodeAlignBackgroundColor",
        name: "Node Alignment Toolbar Background Color",
        type: "color",
        defaultValue: "1b1b1b",
        category: ["☲ NodeAlign", "NodeAlignment", "BackgroundColor"],
        onChange: refresh
    },
    {
        id: "NodeAlign.NodeAlignIconBackgroundColor",
        name: "Node Alignment Icon Background Color",
        type: "color",
        defaultValue: "2a2a2a",
        category: ["☲ NodeAlign", "NodeAlignment", "IconBackgroundColor"],
        tooltip: "Use parameter “363636” to match ComfyUI menu bar color for an icon-free background effect",
        onChange: refresh
    },
    {
        id: "NodeAlign.NodeAlignIconColor",
        name: "Node Alignment Icon Color",
        type: "color",
        defaultValue: "e0e0e0",
        category: ["☲ NodeAlign", "NodeAlignment", "IconColor"],
        onChange: refresh
    },
    {
        id: "NodeAlign.NodeAlignDividerColor",
        name: "Node Alignment Divider Color",
        type: "color",
        defaultValue: "666",
        category: ["☲ NodeAlign", "NodeAlignment", "DividerColor"],
        onChange: refresh
    }
];

app.registerExtension({
    name: "NodeAlign.Settings",
    settings: nodeAlignSettings
});
