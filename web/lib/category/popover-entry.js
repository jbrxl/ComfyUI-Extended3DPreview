import { ENTRY_CLASS } from "./category.constants.js";

export const createEntry = ({ icon, label, run }, close) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = ENTRY_CLASS;
    item.innerHTML = `<i class="icon-[lucide--${icon}]"></i><span></span>`;
    item.querySelector("span").textContent = label;
    item.onclick = (e) => { e.stopPropagation(); close(); run(); };
    return item;
};
