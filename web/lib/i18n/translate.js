import { app } from "../../../../scripts/app.js";
import { FALLBACK_LOCALE, LOCALE_SETTING, MESSAGES } from "./i18n.constants.js";

const currentLocale = () => app.extensionManager?.setting?.get(LOCALE_SETTING) ?? FALLBACK_LOCALE;

export const t = (key) => (MESSAGES[currentLocale()] ?? MESSAGES[FALLBACK_LOCALE])[key];
