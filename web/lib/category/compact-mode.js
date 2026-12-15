// Like the native toolbar: a narrow node keeps icons only and folds the mode buttons into one menu.
export const watchCompact = (overlay) => {
    const show = (selector, visible) => overlay.querySelectorAll(selector).forEach((el) => { el.style.display = visible ? "" : "none"; });
    const select = overlay.querySelector("select");
    const setCompact = (compact) => {
        show("[data-full]", !compact);
        show("[data-compact]", compact);
        if (select) select.style.minWidth = compact ? "0" : "90px";
    };
    const fit = () => {
        setCompact(false);
        setCompact(overlay.scrollWidth > overlay.clientWidth);
    };
    new ResizeObserver(fit).observe(overlay);
    fit();
};
