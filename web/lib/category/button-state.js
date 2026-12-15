export const setButtonActive = (button, active) => {
    button.classList.toggle("bg-muted", active);
    button.classList.toggle("bg-transparent", !active);
    button.classList.toggle("hover:bg-accent", !active);
};

export const markFull = (button) => {
    button.dataset.full = "1";
    return button;
};
