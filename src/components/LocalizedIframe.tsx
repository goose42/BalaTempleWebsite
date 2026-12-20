"use client";

import type { IframeHTMLAttributes } from "react";
import type { Localized } from "@/i18n/types";
import { pick } from "@/i18n/types";
import { useLanguage } from "./LanguageProvider";

interface LocalizedIframeProps
  extends Omit<IframeHTMLAttributes<HTMLIFrameElement>, "title"> {
  title: Localized;
}

/** An `<iframe>` whose accessible title follows the active language. */
export function LocalizedIframe({ title, ...props }: LocalizedIframeProps) {
  const { lang } = useLanguage();
  return <iframe title={pick(title, lang)} {...props} />;
}
