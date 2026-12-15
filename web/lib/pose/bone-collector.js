export const collectBones = (root) => {
    const bones = [];
    root?.traverse((object) => { if (object.isBone) bones.push(object); });
    return bones;
};
