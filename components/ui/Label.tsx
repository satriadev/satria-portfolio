import { ArchiveIcon, GlobeIcon, LockIcon } from "@primer/octicons-react";

import { cn } from "@/lib/utils";

type LabelVisibility = "public" | "private" | "archived";

const labels: Record<LabelVisibility, { text: string; icon: typeof GlobeIcon }> = {
  public: { text: "Public", icon: GlobeIcon },
  private: { text: "Private", icon: LockIcon },
  archived: { text: "Archived", icon: ArchiveIcon },
};

type LabelProps = {
  visibility?: LabelVisibility;
  className?: string;
};

export function Label({ visibility = "public", className }: LabelProps) {
  const { text, icon: Icon } = labels[visibility];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border-default px-2 py-0.5 text-xs font-medium text-fg-muted",
        className,
      )}
    >
      <Icon size={12} aria-hidden="true" />
      {text}
    </span>
  );
}
