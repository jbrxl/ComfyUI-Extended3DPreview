import { t } from "../i18n/translate.js";
import { NO_SELECTION } from "./bone-list.constants.js";
import { buildBoneListView } from "./bone-list-view.js";

export const createBoneList = ({ onPick }) => {
    const select = buildBoneListView();
    let bones = [];
    select.onchange = () => onPick(select.value === NO_SELECTION ? null : bones[Number(select.value)]);
    return {
        element: select,
        setBones: (newBones) => {
            bones = newBones;
            select.length = 0;
            select.append(new Option(t("bonePlaceholder"), NO_SELECTION));
            bones.forEach((bone, i) => select.append(new Option(bone.name, String(i))));
        },
        setSelected: (bone) => { select.value = bone ? String(bones.indexOf(bone)) : NO_SELECTION; },
        setVisible: (visible) => { select.style.display = visible ? "" : "none"; },
    };
};
