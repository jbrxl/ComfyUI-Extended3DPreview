import { SELECT_STYLE, STOP_EVENTS } from "./bone-list.constants.js";

export const buildBoneListView = () => {
    const select = document.createElement("select");
    select.style.cssText = SELECT_STYLE;
    // Without this, the viewer's orbit controls capture events meant for the list.
    STOP_EVENTS.forEach((type) => select.addEventListener(type, (e) => e.stopPropagation()));
    return select;
};
