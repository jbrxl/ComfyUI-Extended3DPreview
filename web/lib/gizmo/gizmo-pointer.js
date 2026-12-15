import { OFFSCREEN_POINTER } from "./gizmo.constants.js";

// Pointer coordinates in the viewer's frame (letterbox and graph zoom included).
export const createPointerReader = (viewer, isDragging) => (event) => {
    const ndc = viewer.clientPointToNdc(event.clientX, event.clientY);
    const isOutside = !ndc || (!ndc.inside && !isDragging());
    const { x, y } = isOutside ? { x: OFFSCREEN_POINTER, y: OFFSCREEN_POINTER } : ndc;
    return { x, y, button: event.button };
};
