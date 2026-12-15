export const createPoseSelection = ({ viewer, gizmo, state, onChange }) => {
    const select = (bone) => {
        state.selected = bone;
        if (bone) gizmo.attach(bone); else gizmo.detach();
        viewer.forceRender();
        onChange();
    };
    const setPosing = (on) => {
        state.isPosing = on;
        if (!on) return select(null);
        gizmo.ensure();
        viewer.forceRender();
        onChange();
    };
    return { select, setPosing };
};
