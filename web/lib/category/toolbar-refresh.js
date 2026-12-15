import { GIZMO_ROTATE, GIZMO_TRANSLATE } from "../gizmo/gizmo.constants.js";
import { refreshModeMenu } from "./mode-menu.js";
import { setButtonActive } from "./button-state.js";

export const refreshButtons = (buttons, controller) => {
    const { isPosing } = controller.state;
    const { mode } = controller.gizmo;
    setButtonActive(buttons.toggle, isPosing);
    setButtonActive(buttons.rotate, isPosing && mode === GIZMO_ROTATE);
    setButtonActive(buttons.translate, isPosing && mode === GIZMO_TRANSLATE);
    refreshModeMenu(buttons.modeMenu, controller);
};
