import { POPOVER_ATTRIBUTE, POPOVER_CLASS, POPOVER_STYLE } from "./category.constants.js";
import { createEntry } from "./popover-entry.js";

export const openPopover = (anchor, entries) => {
    const existing = document.querySelector(`[${POPOVER_ATTRIBUTE}]`);
    if (existing) return existing.close();
    const menu = document.createElement("div");
    const { left, bottom } = anchor.getBoundingClientRect();
    menu.setAttribute(POPOVER_ATTRIBUTE, "1");
    menu.className = POPOVER_CLASS;
    menu.style.cssText = `${POPOVER_STYLE}left:${left}px;top:${bottom + 4}px;`;
    const onOutside = (e) => { if (!menu.contains(e.target) && !anchor.contains(e.target)) menu.close(); };
    menu.close = () => { menu.remove(); document.removeEventListener("pointerdown", onOutside, true); };
    entries.forEach((entry) => menu.append(createEntry(entry, menu.close)));
    document.body.append(menu);
    document.addEventListener("pointerdown", onOutside, true);
};
