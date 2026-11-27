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
        tooltip: "Controls WHEN the alignment toolbar is visible.\nPermanent: the toolbar stays on screen at all times. This option is only meaningful when the toolbar is not attached to the selection (Toolbar Placement = Screen Absolute); in Selection-Relative mode the toolbar follows the selection.\nThis setting does not control where the toolbar is placed — use Toolbar Placement for that.",
        onChange: refresh
    },
    {
        id: "NodeAlign.SelectionOffsetY",
        name: "Toolbar Placement: Vertical Offset (relative units)",
        type: "slider",
        defaultValue: 0,
        attrs: { min: -5000, max: 5000, step: 1 },
        category: ["☲ NodeAlign", "NodeAlignment", "PlacementOffset"],
        tooltip: "Vertical offset of the Selection-Relative toolbar from the midpoint of the selected nodes' top border, in relative (canvas) units (scales with zoom). Dragging the toolbar vertically updates this setting. The toolbar is always horizontally centered on the selection.",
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
        tooltip: "WHERE the alignment toolbar is placed.\nScreen Absolute: stays at the screen position where you last dragged it.\nSelection-Relative: the toolbar is horizontally centered over the selection and shifted vertically by the 'Toolbar Placement: Vertical Offset' setting. Dragging the toolbar in this mode only changes its vertical position; the offset is saved in relative (canvas) units and scales with zoom, so it stays put relative to the nodes.\nDouble-clicking the toolbar resets placement, position and offset.",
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
