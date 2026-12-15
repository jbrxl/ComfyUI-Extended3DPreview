import { SHORTCUTS, TEXT_FIELD_TAGS } from "./input.constants.js";

export const attachShortcuts = ({ scope, controller }) => {
    scope.listen(window, "keydown", (e) => {
        const mode = SHORTCUTS[e.key.toLowerCase()];
        const isTyping = TEXT_FIELD_TAGS.test(e.target?.tagName ?? "");
        if (mode && controller.state.isPosing && !isTyping) controller.activateMode(mode);
    });
};
