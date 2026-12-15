import { BUTTON_CLASS } from "./category.constants.js";

export const createToolbarButton = (icon, text, onClick) => {
    const button = document.createElement("button");
    button.type = "button";
    button.title = text;
    button.className = `${BUTTON_CLASS} bg-transparent hover:bg-accent`;
    button.innerHTML = `<i class="icon-[lucide--${icon}]"></i><span data-full></span>`;
    button.querySelector("span").textContent = text;
    button.onclick = (e) => { e.stopPropagation(); onClick(); };
    return button;
};
