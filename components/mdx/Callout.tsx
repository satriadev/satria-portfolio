import { AlertIcon, GoalIcon, InfoIcon, LightBulbIcon, StopIcon } from "@primer/octicons-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CalloutType = "note" | "tip" | "important" | "warning" | "caution";

const calloutStyles: Record<
  CalloutType,
  {
    label: string;
    icon: typeof InfoIcon;
    iconClass: string;
    borderClass: string;
  }
> = {
  note: {
    label: "Note",
    icon: InfoIcon,
    iconClass: "text-accent-fg",
    borderClass: "border-l-accent-fg",
  },
  tip: {
    label: "Tip",
    icon: LightBulbIcon,
    iconClass: "text-success-emphasis",
    borderClass: "border-l-success-emphasis",
  },
  important: {
    label: "Important",
    icon: GoalIcon,
    iconClass: "text-done-fg",
    borderClass: "border-l-done-fg",
  },
  warning: {
    label: "Warning",
    icon: AlertIcon,
    iconClass: "text-attention-fg",
    borderClass: "border-l-attention-fg",
  },
  caution: {
    label: "Caution",
    icon: StopIcon,
    iconClass: "text-danger-fg",
    borderClass: "border-l-danger-fg",
  },
};

type CalloutProps = {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
};

export function Callout({ type = "note", title, children }: CalloutProps) {
  const style = calloutStyles[type];
  const Icon = style.icon;

  return (
    <aside
      role="note"
      className={cn(
        "my-4 rounded-md border border-border-default border-l-4 bg-bg-subtle px-4 py-3",
        style.borderClass,
      )}
    >
      <p className="flex items-center gap-2 text-sm font-semibold text-fg-default">
        <Icon size={16} aria-hidden="true" className={style.iconClass} />
        {title ?? style.label}
      </p>
      <div className="mt-1 text-sm text-fg-default [&>p]:my-0 [&>ul]:my-1 [&>ol]:my-1">
        {children}
      </div>
    </aside>
  );
}
