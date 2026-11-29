import { cn } from "@/lib/utils";
import { getLanguageColor } from "@/lib/language-colors";

type LanguageDotProps = {
  language: string;
  className?: string;
};

export function LanguageDot({ language, className }: LanguageDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("size-3 shrink-0 rounded-full", className)}
      style={{ backgroundColor: getLanguageColor(language) }}
    />
  );
}
