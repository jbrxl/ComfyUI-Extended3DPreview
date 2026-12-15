import { createOverlayCanvas } from "./overlay-canvas.js";
import { createBoneProjector } from "./bone-projector.js";
import { findNearestBone } from "./find-nearest-bone.js";
import { drawDots } from "./draw-dots.js";

// Draws bones as dots and finds the one under the cursor.
export const createJointOverlay = (viewer, container) => {
    const { ctx, clear } = createOverlayCanvas(container);
    const projectBones = createBoneProjector(viewer);
    return {
        clear,
        findBoneAt: (bones, x, y) => findNearestBone(bones, projectBones(bones), x, y),
        draw: (bones, selected) => {
            clear();
            drawDots(ctx, container, projectBones(bones), bones.indexOf(selected));
        },
    };
};
