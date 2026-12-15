import { createBoneGizmo } from "../gizmo/bone-gizmo.js";
import { createPoseState } from "./pose-state.js";
import { refreshModel } from "./pose-model.js";
import { createPoseSelection } from "./pose-selection.js";
import { createPoseCommands } from "./pose-commands.js";

export const createPoseController = (viewer, { onChange }) => {
    const gizmo = createBoneGizmo(viewer);
    const state = createPoseState();
    const context = { viewer, gizmo, state, onChange };
    const selection = createPoseSelection(context);
    const commands = createPoseCommands(context, selection.setPosing);
    return { state, gizmo, ...selection, ...commands, refreshModel: () => refreshModel(context) };
};
