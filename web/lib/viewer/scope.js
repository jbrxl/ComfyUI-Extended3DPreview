// Groups a preview's global listeners so they can be removed when the node goes away.
export const createScope = () => {
    const disposers = [];
    return {
        listen: (target, type, handler, options) => {
            target.addEventListener(type, handler, options);
            disposers.push(() => target.removeEventListener(type, handler, options));
        },
        observe: (target, callback, options) => {
            const observer = new MutationObserver(callback);
            observer.observe(target, options);
            disposers.push(() => observer.disconnect());
        },
        dispose: () => disposers.splice(0).forEach((dispose) => dispose()),
    };
};
