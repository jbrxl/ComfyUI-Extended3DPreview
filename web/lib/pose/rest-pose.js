export const captureRestPose = (bones) => bones.map((bone) => ({
    position: bone.position.clone(),
    quaternion: bone.quaternion.clone(),
    scale: bone.scale.clone(),
}));

export const applyRestPose = (bones, restPose) => bones.forEach((bone, i) => {
    bone.position.copy(restPose[i].position);
    bone.quaternion.copy(restPose[i].quaternion);
    bone.scale.copy(restPose[i].scale);
});
