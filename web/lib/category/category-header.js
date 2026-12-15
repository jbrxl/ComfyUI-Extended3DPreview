import { t } from "../i18n/translate.js";
import { COMPACT_ICON_HTML } from "./category.constants.js";

export const createHeader = (nativeTrigger) => {
    const header = nativeTrigger.cloneNode(true);
    ["id", "aria-controls", "data-testid"].forEach((attr) => header.removeAttribute(attr));
    header.querySelectorAll("i:not([class*='chevron'])").forEach((icon) => icon.remove());
    [...header.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE).forEach((node) => node.remove());
    const label = Object.assign(document.createElement("span"), { textContent: t("joints") });
    label.dataset.full = "1";
    header.prepend(label);
    header.setAttribute("aria-label", t("joints"));
    header.insertAdjacentHTML("afterbegin", COMPACT_ICON_HTML);
    header.onclick = (e) => { e.stopPropagation(); nativeTrigger.click(); };
    return header;
};
