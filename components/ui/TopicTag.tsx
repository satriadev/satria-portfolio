import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type TopicTagProps = {
  children: ReactNode;
  href?: string;
  className?: string;
};

const classes =
  "inline-flex items-center rounded-full bg-accent-subtle px-2.5 py-0.5 text-xs font-medium text-accent-fg transition-colors hover:bg-accent-fg hover:text-fg-on-emphasis";

export function TopicTag({ children, href, className }: TopicTagProps) {
  if (href) {
    return (
      <Link href={href} className={cn(classes, className)}>
        {children}
      </Link>
    );
  }

  return <span className={cn(classes, className)}>{children}</span>;
}
