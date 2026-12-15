import { createScope } from "./scope.js";
import { createPoseUi } from "./pose-ui.js";
import { createJointOverlay } from "../overlay/joint-overlay.js";
import { attachBonePicking } from "../input/bone-picking.js";
import { attachShortcuts } from "../input/shortcuts.js";
import { startRenderLoop } from "./render-loop.js";
import { findToolbarRoot, prepareContainer } from "./viewer-layout.js";

export const attachJointPose = (viewer) => {
    const container = prepareContainer(viewer);
    const scope = createScope();
    const overlay = createJointOverlay(viewer, container);
    const toolbarRoot = findToolbarRoot(container);
    const controller = createPoseUi({ viewer, toolbarRoot, scope });
    attachBonePicking({ scope, viewer, controller, overlay });
    attachShortcuts({ scope, controller });
    startRenderLoop({ container, scope, controller, overlay });
};
