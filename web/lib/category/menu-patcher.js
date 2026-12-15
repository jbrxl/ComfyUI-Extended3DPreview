import { ITEM_ATTRIBUTE, POPOVER } from "./category.constants.js";
import { createMenuItem } from "./category-menu-item.js";

// Adds the "Articulations" entry to the native category menu when it opens.
export const createMenuPatcher = ({ trigger, controller, isActive, enter }) => () => {
    const nativeTrigger = trigger();
    if (!nativeTrigger || !controller.state.bones.length) return;
    const popover = document.querySelector(`${POPOVER}[aria-labelledby="${nativeTrigger.id}"]`);
    if (!popover || popover.querySelector(`[${ITEM_ATTRIBUTE}]`)) return;
    const nativeItems = [...popover.querySelectorAll(":scope > button")];
    if (!nativeItems.length) return;
    popover.appendChild(createMenuItem(nativeItems, isActive(), () => { nativeTrigger.click(); enter(); }));
};
