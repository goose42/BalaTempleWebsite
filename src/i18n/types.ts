export type Lang = "en" | "ta";

/** A piece of copy that exists in both site languages. */
export interface Localized {
  en: string;
  ta: string;
}

export const LANG_STORAGE_KEY = "balatemple-lang";

export function pick(value: Localized, lang: Lang): string {
  return value[lang];
}
