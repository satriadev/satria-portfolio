import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type MarkdownBodyProps = {
  children: ReactNode;
  className?: string;
};

export function MarkdownBody({ children, className }: MarkdownBodyProps) {
  return <div className={cn("markdown-body", className)}>{children}</div>;
}
