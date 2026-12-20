"use client";

import type { HTMLAttributes, ReactNode } from "react";
import type { Localized } from "@/i18n/types";
import { pick } from "@/i18n/types";
import { useLanguage } from "./LanguageProvider";

interface LocalizedNavProps extends Omit<HTMLAttributes<HTMLElement>, "aria-label"> {
  label: Localized;
  children: ReactNode;
}

/** A `<nav>` whose aria-label follows the active language. */
export function LocalizedNav({ label, children, ...props }: LocalizedNavProps) {
  const { lang } = useLanguage();
  return (
    <nav aria-label={pick(label, lang)} {...props}>
      {children}
    </nav>
  );
}
