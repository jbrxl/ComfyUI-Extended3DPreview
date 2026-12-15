import { GIZMO_ROTATE } from "./gizmo.constants.js";
import { buildControls } from "./gizmo-controls.js";

export const createBoneGizmo = (viewer) => {
    let controls = null;
    const ensure = () => (controls ??= buildControls(viewer));
    return {
        ensure,
        attach: (bone) => ensure().attach(bone),
        detach: () => controls?.detach(),
        setMode: (mode) => ensure().setMode(mode),
        syncCamera: () => { if (controls) controls.camera = viewer.cameraManager.activeCamera; },
        get mode() { return controls ? controls.mode : GIZMO_ROTATE; },
        get hoveredAxis() { return controls?.axis ?? null; },
        get isDragging() { return Boolean(controls?.dragging); },
    };
};
