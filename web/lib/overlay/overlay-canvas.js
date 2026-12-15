import { OVERLAY_CANVAS_STYLE } from "./overlay.constants.js";

export const createOverlayCanvas = (container) => {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = OVERLAY_CANVAS_STYLE;
    container.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const clear = () => {
        const { clientWidth: w, clientHeight: h } = container;
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        ctx.clearRect(0, 0, w, h);
    };
    return { ctx, clear };
};
