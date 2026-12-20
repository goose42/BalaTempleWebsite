"use client";

import { UI } from "@/i18n/dictionary";
import { pick } from "@/i18n/types";
import { useLanguage } from "./LanguageProvider";

interface LanguageToggleProps {
  variant?: "header" | "drawer";
}

export function LanguageToggle({ variant = "header" }: LanguageToggleProps) {
  const { lang, setLang } = useLanguage();
  const isDrawer = variant === "drawer";

  return (
    <div
      role="group"
      aria-label={pick(UI.language, lang)}
      data-testid="language-toggle"
      className={`inline-flex items-center rounded-full border p-0.5 ${
        isDrawer
          ? "w-full border-white/25 bg-white/10"
          : "border-white/30 bg-white/10"
      }`}
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        aria-label={pick(UI.english, lang)}
        className={`rounded-full font-semibold transition-colors ${
          isDrawer ? "flex-1 px-4 py-2 text-sm" : "px-2.5 py-1 text-xs"
        } ${
          lang === "en"
            ? "bg-white text-temple-navy shadow-sm"
            : "text-white hover:bg-white/15"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ta")}
        aria-pressed={lang === "ta"}
        aria-label={pick(UI.tamil, lang)}
        lang="ta"
        className={`rounded-full font-semibold transition-colors ${
          isDrawer ? "flex-1 px-4 py-2 text-sm" : "px-2.5 py-1 text-xs"
        } ${
          lang === "ta"
            ? "bg-white text-temple-navy shadow-sm"
            : "text-white hover:bg-white/15"
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
}
