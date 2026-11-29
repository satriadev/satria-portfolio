"use client";

import { CheckIcon, CopyIcon } from "@primer/octicons-react";
import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

export function CodeBlock({ children, className, ...props }: ComponentPropsWithoutRef<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const text = preRef.current?.textContent ?? "";

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="group/code relative">
      <pre ref={preRef} className={cn(className)} {...props}>
        {children}
      </pre>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied" : "Copy code"}
        className="absolute right-2 top-2 inline-flex size-7 items-center justify-center rounded-md border border-border-default bg-bg-default text-fg-muted opacity-100 transition-opacity hover:text-fg-default focus-visible:opacity-100 sm:opacity-0 sm:group-hover/code:opacity-100 sm:group-focus-within/code:opacity-100 sm:focus-visible:opacity-100"
      >
        {copied ? (
          <CheckIcon size={14} aria-hidden="true" className="text-success-emphasis" />
        ) : (
          <CopyIcon size={14} aria-hidden="true" />
        )}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Code copied to clipboard" : ""}
      </span>
    </div>
  );
}
