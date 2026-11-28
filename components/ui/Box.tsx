import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type BoxProps = {
  title?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
};

export function Box({ title, action, children, className, bodyClassName }: BoxProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-md border border-border-default bg-bg-default",
        className,
      )}
    >
      {title ? (
        <header className="flex items-center justify-between gap-3 border-b border-border-default bg-bg-subtle px-4 py-2">
          <div className="text-sm font-semibold text-fg-default">{title}</div>
          {action ? <div className="flex items-center gap-2">{action}</div> : null}
        </header>
      ) : null}
      <div className={cn("p-4", bodyClassName)}>{children}</div>
    </section>
  );
}
