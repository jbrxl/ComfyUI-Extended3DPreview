import { collectBones } from "./bone-collector.js";
import { captureRestPose } from "./rest-pose.js";

// Call every frame: detects a model change.
export const refreshModel = ({ viewer, gizmo, state, onChange }) => {
    const model = viewer.getCurrentModel();
    if (model === state.model) return;
    Object.assign(state, { model, selected: null, bones: collectBones(model) });
    state.restPose = captureRestPose(state.bones);
    gizmo.detach();
    if (state.bones.length && viewer.hasSkeleton?.()) viewer.setShowSkeleton(true);
    onChange();
};
