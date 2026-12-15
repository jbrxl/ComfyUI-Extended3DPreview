import { GIZMO_ROTATE, GIZMO_TRANSLATE } from "../gizmo/gizmo.constants.js";
import { t } from "../i18n/translate.js";

export const menuEntries = (controller) => [
    { icon: "move", label: t("translate"), run: () => controller.activateMode(GIZMO_TRANSLATE) },
    { icon: "rotate-3d", label: t("rotate"), run: () => controller.activateMode(GIZMO_ROTATE) },
    { icon: "rotate-ccw", label: t("reset"), run: () => controller.resetPose() },
];
