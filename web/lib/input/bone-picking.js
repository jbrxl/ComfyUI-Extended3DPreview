import { CLICK_MAX_TRAVEL_PX } from "./input.constants.js";

// pointerup is listened to on window: the orbit controls capture the pointer.
export const attachBonePicking = ({ scope, viewer, controller, overlay }) => {
    let press = null;
    scope.listen(viewer.domElement, "pointerdown", (e) => {
        press = { x: e.clientX, y: e.clientY, onGizmo: Boolean(controller.gizmo.hoveredAxis) };
    }, true);
    scope.listen(window, "pointerup", (e) => {
        const start = press;
        press = null;
        if (!start || !controller.state.isPosing || start.onGizmo || controller.gizmo.isDragging) return;
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > CLICK_MAX_TRAVEL_PX) return;
        controller.select(overlay.findBoneAt(controller.state.bones, e.clientX, e.clientY));
    }, true);
};
