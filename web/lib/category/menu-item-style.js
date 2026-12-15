import { ACTIVE_ITEM_CLASSES, IDLE_ITEM_CLASSES } from "./category.constants.js";

export const setItemActive = (item, active) => {
    item.classList.remove(...(active ? IDLE_ITEM_CLASSES : ACTIVE_ITEM_CLASSES));
    item.classList.add(...(active ? ACTIVE_ITEM_CLASSES : IDLE_ITEM_CLASSES));
};
