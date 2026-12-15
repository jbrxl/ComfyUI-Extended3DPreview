import { app } from "../../scripts/app.js";
import { EXTENSION_NAME, PREVIEW_CLASSES } from "./lib/viewer/viewer.constants.js";
import { attachWhenViewerReady } from "./lib/viewer/attach-when-viewer-ready.js";

app.registerExtension({
    name: EXTENSION_NAME,
    nodeCreated: (node) => {
        if (PREVIEW_CLASSES.has(node.constructor.comfyClass)) attachWhenViewerReady(node);
    },
});
