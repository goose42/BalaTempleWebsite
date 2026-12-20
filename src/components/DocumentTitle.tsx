"use client";

import { useEffect } from "react";
import type { Localized } from "@/i18n/types";
import { pick } from "@/i18n/types";
import { useLanguage } from "./LanguageProvider";

interface DocumentTitleProps {
  title: Localized;
  /** Append " | balatemple" like the Next.js metadata template. */
  withSiteName?: boolean;
}

/**
 * Keeps the browser tab title in sync with the active language. The static
 * build ships an English `<title>`; this updates it once the stored language
 * is known and whenever the visitor toggles languages.
 */
export function DocumentTitle({ title, withSiteName = true }: DocumentTitleProps) {
  const { lang } = useLanguage();
  const text = pick(title, lang);

  useEffect(() => {
    document.title = withSiteName ? `${text} | balatemple` : text;
  }, [text, withSiteName]);

  return null;
}
