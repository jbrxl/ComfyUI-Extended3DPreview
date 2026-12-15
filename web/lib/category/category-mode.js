import { buildOverlay } from "./category-overlay.js";
import { createToolbarButtons } from "./category-toolbar.js";
import { refreshButtons } from "./toolbar-refresh.js";

export const createCategoryMode = (trigger, controller, extras) => {
    let overlay = null;
    let buttons = null;
    const enter = () => {
        if (overlay) return;
        buttons = createToolbarButtons(controller);
        overlay = buildOverlay(trigger(), buttons, extras);
        controller.setPosing(true);
    };
    const leave = () => {
        overlay?.remove();
        overlay = buttons = null;
        if (controller.state.isPosing) controller.setPosing(false);
    };
    return { enter, leave, isActive: () => Boolean(overlay), refresh: () => buttons && refreshButtons(buttons, controller) };
};
