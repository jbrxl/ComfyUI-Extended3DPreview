export const startRenderLoop = ({ container, scope, controller, overlay }) => {
    const renderFrame = () => {
        if (!container.isConnected) return scope.dispose();
        requestAnimationFrame(renderFrame);
        controller.refreshModel();
        controller.gizmo.syncCamera();
        const { isPosing, bones, selected } = controller.state;
        if (isPosing) overlay.draw(bones, selected); else overlay.clear();
    };
    renderFrame();
};
