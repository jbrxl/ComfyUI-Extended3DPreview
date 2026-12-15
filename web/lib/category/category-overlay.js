import { OVERLAY_STYLE, SEPARATOR_CLASS } from "./category.constants.js";
import { createHeader } from "./category-header.js";
import { watchCompact } from "./compact-mode.js";

// Bar modelled on the native toolbar, laid over it.
export const buildOverlay = (nativeTrigger, buttons, extras) => {
    const nativeBar = nativeTrigger.parentElement;
    if (getComputedStyle(nativeBar).position === "static") nativeBar.style.position = "relative";
    const overlay = document.createElement("div");
    const separator = document.createElement("div");
    overlay.className = nativeBar.className;
    overlay.style.cssText = OVERLAY_STYLE;
    separator.className = SEPARATOR_CLASS;
    overlay.append(createHeader(nativeTrigger), separator, ...Object.values(buttons), ...extras);
    nativeBar.appendChild(overlay);
    watchCompact(overlay);
    return overlay;
};
