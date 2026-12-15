import { DOT_COLOR, DOT_RADIUS, FULL_CIRCLE, SELECTED_DOT_COLOR, SELECTED_DOT_RADIUS } from "./overlay.constants.js";

export const drawDots = (ctx, container, points, selectedIndex) => {
    const rect = container.getBoundingClientRect();
    // The ComfyUI graph zooms with CSS: ratio of displayed size to local size.
    const zoom = rect.width / (container.clientWidth || 1) || 1;
    points.forEach((point, i) => {
        if (!point) return;
        const isSelected = i === selectedIndex;
        ctx.beginPath();
        ctx.arc((point.x - rect.left) / zoom, (point.y - rect.top) / zoom, isSelected ? SELECTED_DOT_RADIUS : DOT_RADIUS, 0, FULL_CIRCLE);
        ctx.fillStyle = isSelected ? SELECTED_DOT_COLOR : DOT_COLOR;
        ctx.fill();
    });
};
