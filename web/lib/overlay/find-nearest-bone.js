import { PICK_RADIUS_PX } from "./overlay.constants.js";

export const findNearestBone = (bones, points, clientX, clientY) => {
    let nearest = null;
    let nearestDistance = PICK_RADIUS_PX;
    points.forEach((point, i) => {
        const distance = point ? Math.hypot(point.x - clientX, point.y - clientY) : Infinity;
        if (distance < nearestDistance) { nearestDistance = distance; nearest = bones[i]; }
    });
    return nearest;
};
