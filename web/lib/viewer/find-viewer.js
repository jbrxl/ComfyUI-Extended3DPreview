export const findViewer = async (node) => {
    const service = window.comfyAPI?.load3dService?.useLoad3dService?.();
    if (!service) return null;
    try {
        const viewer = await service.getLoad3dAsync(node);
        return viewer?.view?.canvas?.parentElement ? viewer : null;
    } catch {
        return null; // viewer not ready yet: retry
    }
};
