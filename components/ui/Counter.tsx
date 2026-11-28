import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type CounterProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

export function Counter({ children, className, ...rest }: CounterProps) {
  return (
    <span
      className={cn(
        "inline-flex min-w-5 items-center justify-center rounded-full border border-border-muted bg-bg-inset px-1.5 py-0.5 text-xs font-medium leading-none text-fg-default",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
