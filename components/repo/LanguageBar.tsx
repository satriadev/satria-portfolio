import { LanguageDot } from "@/components/repo/LanguageDot";
import { getLanguageColor } from "@/lib/language-colors";
import { cn } from "@/lib/utils";

type LanguageBarProps = {
  languages: Record<string, number>;
  className?: string;
  showLegend?: boolean;
};

export function LanguageBar({ languages, className, showLegend = true }: LanguageBarProps) {
  const entries = Object.entries(languages).sort(([, a], [, b]) => b - a);
  const total = entries.reduce((sum, [, value]) => sum + value, 0);

  if (entries.length === 0 || total <= 0) {
    return null;
  }

  const summary = entries.map(([name, value]) => `${name} ${value}%`).join(", ");

  return (
    <div className={cn("space-y-2", className)}>
      <div
        role="img"
        aria-label={`Language composition: ${summary}`}
        className="flex h-2 w-full overflow-hidden rounded-full bg-border-muted"
      >
        {entries.map(([name, value]) => (
          <span
            key={name}
            aria-hidden="true"
            style={{
              width: `${(value / total) * 100}%`,
              backgroundColor: getLanguageColor(name),
            }}
            className="h-full"
          />
        ))}
      </div>

      {showLegend ? (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          {entries.map(([name, value]) => (
            <li key={name} className="inline-flex items-center gap-1.5 text-fg-default">
              <LanguageDot language={name} />
              <span className="font-medium">{name}</span>
              <span className="text-fg-muted">{value}%</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
