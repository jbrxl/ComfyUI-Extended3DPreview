import { ndcToClient } from "./ndc-to-client.js";

export const createBoneProjector = (viewer) => {
    const Vector3 = viewer.cameraManager.activeCamera.position.constructor;
    return (bones) => bones.map((bone) => {
        const ndc = bone.getWorldPosition(new Vector3()).project(viewer.cameraManager.activeCamera);
        return ndc.z > 1 ? null : ndcToClient(viewer, ndc);
    });
};
