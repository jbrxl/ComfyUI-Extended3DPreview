export const prepareContainer = (viewer) => {
    const container = viewer.view.canvas.parentElement;
    if (getComputedStyle(container).position === "static") container.style.position = "relative";
    return container;
};

// The canvas container sits 3 levels below the area that also holds the native toolbar.
export const findToolbarRoot = (container) => container.parentElement.parentElement.parentElement;
