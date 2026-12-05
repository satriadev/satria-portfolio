import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

import { CopyButton } from "./CopyButton";

export function CodeBlock({ children, className, ...props }: ComponentPropsWithoutRef<"pre">) {
  return (
    <div className="group/code relative" data-code-block>
      <pre className={cn(className)} {...props}>
        {children}
      </pre>
      <CopyButton />
    </div>
  );
}
