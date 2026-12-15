import { GIZMO_RENDER_ORDER, GIZMO_ROTATE } from "./gizmo.constants.js";
import { createPointerReader } from "./gizmo-pointer.js";

// Instantiated from the native viewer's TransformControls class: same three.js version.
export const buildControls = (viewer) => {
    const TransformControls = viewer.gizmoManager.transformControls.constructor;
    const controls = new TransformControls(viewer.cameraManager.activeCamera, viewer.domElement);
    controls.setMode(GIZMO_ROTATE);
    controls.setSpace("local");
    controls._getPointer = createPointerReader(viewer, () => controls.dragging);
    controls.addEventListener("dragging-changed", (e) => { viewer.controlsManager.controls.enabled = !e.value; });
    controls.addEventListener("change", () => viewer.forceRender());
    const helper = controls.getHelper();
    helper.renderOrder = GIZMO_RENDER_ORDER;
    viewer.sceneManager.scene.add(helper);
    return controls;
};
