import { CHEVRON_HTML, MODE_ICONS } from "./category.constants.js";
import { menuEntries } from "./mode-entries.js";
import { openPopover } from "./popover-menu.js";
import { createToolbarButton } from "./toolbar-button.js";

export const createModeMenu = (controller) => {
    const button = createToolbarButton("move", "", () => openPopover(button, menuEntries(controller)));
    button.insertAdjacentHTML("beforeend", CHEVRON_HTML);
    button.dataset.compact = "1";
    return button;
};

export const refreshModeMenu = (button, controller) => {
    button.firstElementChild.className = `icon-[lucide--${MODE_ICONS[controller.gizmo.mode] ?? "move"}]`;
};
