"use client";

import { UI } from "@/i18n/dictionary";
import { pick, type Localized } from "@/i18n/types";
import { useLanguage } from "./LanguageProvider";
import { LocalizedText } from "./LocalizedText";

interface PendingBadgeProps {
  label?: Localized;
  detail?: Localized;
  className?: string;
}

export function PendingBadge({
  label = UI.pending.label,
  detail,
  className = "",
}: PendingBadgeProps) {
  const { lang } = useLanguage();

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border border-dashed border-amber-500/70 bg-amber-50 px-2 py-0.5 font-mono text-xs font-semibold text-amber-900 ${className}`}
      title={detail ? pick(detail, lang) : pick(UI.pending.title, lang)}
    >
      <LocalizedText value={label} />
      {detail ? (
        <span className="font-sans font-normal text-amber-800">
          — <LocalizedText value={detail} />
        </span>
      ) : null}
    </span>
  );
}
