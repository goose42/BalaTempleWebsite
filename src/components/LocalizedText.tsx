import type { ElementType } from "react";
import type { Localized } from "@/i18n/types";

interface LocalizedTextProps {
  value: Localized;
  as?: ElementType;
  className?: string;
}

/**
 * Renders both language variants. CSS (driven by `<html data-lang>`) hides the
 * inactive one, so switching languages is instant and needs no re-render.
 */
export function LocalizedText({
  value,
  as: Tag = "span",
  className,
}: LocalizedTextProps) {
  return (
    <>
      <Tag lang="en" data-lang-text="en" className={className}>
        {value.en}
      </Tag>
      <Tag lang="ta" data-lang-text="ta" className={className}>
        {value.ta}
      </Tag>
    </>
  );
}
