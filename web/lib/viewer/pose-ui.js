import { createBoneList } from "../bone-list/bone-list.js";
import { createPoseController } from "../pose/pose-controller.js";
import { createArticulationsCategory } from "../category/articulations-category.js";

export const createPoseUi = ({ viewer, toolbarRoot, scope }) => {
    let listedBones = null;
    const boneList = createBoneList({ onPick: (bone) => controller.select(bone) });
    const controller = createPoseController(viewer, {
        onChange: () => {
            const { bones, selected } = controller.state;
            if (bones !== listedBones) { listedBones = bones; boneList.setBones(bones); }
            boneList.setSelected(selected);
            boneList.setVisible(bones.length > 0);
            category.refresh();
        },
    });
    const category = createArticulationsCategory({ toolbarRoot, controller, scope, extras: [boneList.element] });
    return controller;
};
