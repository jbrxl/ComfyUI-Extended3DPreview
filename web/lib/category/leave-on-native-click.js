import { ITEM_ATTRIBUTE, POPOVER } from "./category.constants.js";

// Clicking a native category leaves the Articulations category.
export const createLeaveOnNativeClick = ({ trigger, isActive, leave }) => (event) => {
    const nativeTrigger = trigger();
    const popover = event.target.closest?.(POPOVER);
    if (!isActive() || !popover || !nativeTrigger) return;
    const isCategoryPopover = popover.getAttribute("aria-labelledby") === nativeTrigger.id;
    if (isCategoryPopover && !event.target.closest(`[${ITEM_ATTRIBUTE}]`)) setTimeout(leave, 0);
};
