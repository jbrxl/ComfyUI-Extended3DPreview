import { CATEGORY_TRIGGER, OBSERVE_OPTIONS } from "./category.constants.js";
import { createCategoryMode } from "./category-mode.js";
import { createMenuPatcher } from "./menu-patcher.js";
import { createLeaveOnNativeClick } from "./leave-on-native-click.js";

export const createArticulationsCategory = ({ toolbarRoot, controller, scope, extras }) => {
    const trigger = () => toolbarRoot.querySelector(CATEGORY_TRIGGER);
    const mode = createCategoryMode(trigger, controller, extras);
    const patchMenu = createMenuPatcher({ trigger, controller, ...mode });
    scope.observe(document.body, patchMenu, OBSERVE_OPTIONS);
    scope.listen(document, "click", createLeaveOnNativeClick({ trigger, ...mode }), true);
    return { refresh: mode.refresh };
};
