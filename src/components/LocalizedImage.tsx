"use client";

import type { ImgHTMLAttributes } from "react";
import type { Localized } from "@/i18n/types";
import { pick } from "@/i18n/types";
import { useLanguage } from "./LanguageProvider";

interface LocalizedImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "alt"> {
  alt: Localized;
}

/** An `<img>` whose alt text follows the active language. */
export function LocalizedImage({ alt, ...props }: LocalizedImageProps) {
  const { lang } = useLanguage();
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={pick(alt, lang)} {...props} />;
}
