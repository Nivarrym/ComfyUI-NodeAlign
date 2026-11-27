import { app } from "../../scripts/app.js";

const refresh = () => {
    if (window.NodeAlignFull) window.NodeAlignFull.refresh();
};

const nodeAlignSettings = [
    {
        id: "NodeAlign.DisplayMode",
        name: "Node Alignment Toolbar Display Mode",
        type: "combo",
        options: [
            { value: "permanent", text: "Permanent" },
            { value: "on-select", text: "Show on Node Selection" },
            { value: "disabled", text: "Disabled" }
        ],
        defaultValue: "permanent",
        category: ["☲ NodeAlign", "NodeAlignment", "DisplayMode"],
        onChange: refresh
    },
    {
        id: "NodeAlign.PositionMode",
        name: "Toolbar Placement",
        type: "combo",
        options: [
            { value: "absolute", text: "Screen Absolute (drag-and-drop)" },
            { value: "relative", text: "Selection-Relative (drag-and-drop sets offsets)" }
        ],
        defaultValue: "absolute",
        category: ["☲ NodeAlign", "NodeAlignment", "Behavior"],
        tooltip: "Screen Absolute: the toolbar stays at the screen position where you last dragged it.\nSelection-Relative: the toolbar hovers near your current selection, offset from the midpoint of the selection's top border by the Selection Offset X/Y settings — dragging the toolbar writes those offset settings.\nDouble-clicking the toolbar resets placement, position and offsets.",
        onChange: refresh
    },
    {
        id: "NodeAlign.SelectionOffsetX",
        name: "Selection-Relative Offset X (px)",
        type: "slider",
        defaultValue: 0,
        attrs: { min: -5000, max: 5000, step: 1 },
        category: ["☲ NodeAlign", "NodeAlignment", "SelectionOffset"],
        tooltip: "Horizontal offset (screen px) of the toolbar from the calculated position at the midpoint of the selected nodes' top border. Only used in Selection-Relative placement; dragging the toolbar updates this setting.",
        onChange: refresh
    },
    {
        id: "NodeAlign.SelectionOffsetY",
        name: "Selection-Relative Offset Y (px)",
        type: "slider",
        defaultValue: 0,
        attrs: { min: -5000, max: 5000, step: 1 },
        category: ["☲ NodeAlign", "NodeAlignment", "SelectionOffset"],
        tooltip: "Vertical offset (screen px) of the toolbar from the calculated position at the midpoint of the selected nodes' top border. Only used in Selection-Relative placement; dragging the toolbar updates this setting.",
        onChange: refresh
    },
    {
        id: "NodeAlign.RememberPosition",
        name: "Remember Toolbar Position",
        type: "boolean",
        defaultValue: true,
        category: ["☲ NodeAlign", "NodeAlignment", "Behavior"],
        tooltip: "Save the last dragged toolbar position and restore it on the next load."
    },
    {
        id: "NodeAlign.ResetPositionOnLoad",
        name: "Always Reset Toolbar Position on Load",
        type: "boolean",
        defaultValue: false,
        category: ["☲ NodeAlign", "NodeAlignment", "Behavior"],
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
