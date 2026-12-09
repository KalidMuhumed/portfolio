import en from "@/dictionaries/en.json";
import sv from "@/dictionaries/sv.json";

export const locales = ["sv", "en"] as const;
export type Locale = (typeof locales)[number];
export type Dictionary = typeof sv;

export const defaultLocale: Locale = "sv";
export const LOCALE_STORAGE_KEY = "portfolio-locale";
/** Set on <html> while a stored language is being applied; CSS hides the page. */
export const LOCALE_PENDING_ATTRIBUTE = "data-locale-pending";

/**
 * Runs in <head> before the first paint. The HTML is always built in the default
 * language, so when the visitor chose another one this hides the page until React
 * has switched it. The timeout shows the page anyway if the JavaScript never runs.
 */
export const localeBootScript = `(function(){try{var l=localStorage.getItem(${JSON.stringify(
  LOCALE_STORAGE_KEY,
)});if(l&&l!==${JSON.stringify(defaultLocale)}&&${JSON.stringify(
  locales,
)}.indexOf(l)>-1){var d=document.documentElement;d.lang=l;d.setAttribute(${JSON.stringify(
  LOCALE_PENDING_ATTRIBUTE,
)},"");setTimeout(function(){d.removeAttribute(${JSON.stringify(
  LOCALE_PENDING_ATTRIBUTE,
)})},3000)}}catch(e){}})()`;

export const dictionaries: Record<Locale, Dictionary> = {
  sv,
  en,
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
