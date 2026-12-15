import { applyRestPose } from "./rest-pose.js";

export const createPoseCommands = ({ viewer, gizmo, state, onChange }, setPosing) => ({
    activateMode: (mode) => {
        gizmo.setMode(mode);
        if (state.isPosing) onChange(); else setPosing(true);
    },
    resetPose: () => {
        applyRestPose(state.bones, state.restPose);
        viewer.forceRender();
    },
});
