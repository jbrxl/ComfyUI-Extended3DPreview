import { ATTACHED_FLAG, POLL_INTERVAL_MS, POLL_MAX_TRIES } from "./viewer.constants.js";
import { findViewer } from "./find-viewer.js";
import { attachJointPose } from "./attach-joint-pose.js";

// The native viewer is created after the node: wait for it.
export const attachWhenViewerReady = (node) => {
    let tries = 0;
    const poll = async () => {
        if (!node.graph) return;
        const viewer = await findViewer(node);
        if (!viewer && ++tries < POLL_MAX_TRIES) return setTimeout(poll, POLL_INTERVAL_MS);
        if (viewer && !viewer[ATTACHED_FLAG]) { viewer[ATTACHED_FLAG] = true; attachJointPose(viewer); }
    };
    setTimeout(poll, POLL_INTERVAL_MS);
};
