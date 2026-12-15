// Client position (screen px) of a point given in the viewer's normalized coordinates.
export const ndcToClient = (viewer, ndc) => {
    const rect = viewer.view.canvas.getBoundingClientRect();
    const topLeft = viewer.clientPointToNdc(rect.left, rect.top);
    const bottomRight = viewer.clientPointToNdc(rect.right, rect.bottom);
    if (!topLeft || !bottomRight) return null;
    return {
        x: rect.left + (ndc.x - topLeft.x) / (bottomRight.x - topLeft.x) * rect.width,
        y: rect.top + (ndc.y - topLeft.y) / (bottomRight.y - topLeft.y) * rect.height,
    };
};
