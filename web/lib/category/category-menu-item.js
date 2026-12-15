import { t } from "../i18n/translate.js";
import { ITEM_ATTRIBUTE } from "./category.constants.js";
import { setItemActive } from "./menu-item-style.js";

export const createMenuItem = (nativeItems, isActive, onSelect) => {
    const item = nativeItems.at(-1).cloneNode(true);
    item.setAttribute(ITEM_ATTRIBUTE, "1");
    item.innerHTML = `<i class="icon-[lucide--network]"></i> ${t("joints")}`;
    item.setAttribute("aria-pressed", String(isActive));
    setItemActive(item, isActive);
    if (isActive) nativeItems.forEach((native) => setItemActive(native, false));
    item.onclick = (e) => { e.stopPropagation(); onSelect(); };
    return item;
};
