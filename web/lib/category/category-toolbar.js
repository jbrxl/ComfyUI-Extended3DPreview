import { GIZMO_ROTATE, GIZMO_TRANSLATE } from "../gizmo/gizmo.constants.js";
import { t } from "../i18n/translate.js";
import { createModeMenu } from "./mode-menu.js";
import { markFull } from "./button-state.js";
import { createToolbarButton } from "./toolbar-button.js";

export const createToolbarButtons = (controller) => ({
    toggle: createToolbarButton("network", t("joints"), () => controller.setPosing(!controller.state.isPosing)),
    rotate: markFull(createToolbarButton("rotate-3d", t("rotate"), () => controller.activateMode(GIZMO_ROTATE))),
    translate: markFull(createToolbarButton("move", t("translate"), () => controller.activateMode(GIZMO_TRANSLATE))),
    reset: markFull(createToolbarButton("rotate-ccw", t("reset"), () => controller.resetPose())),
    modeMenu: createModeMenu(controller),
});
