"use client";

import { CheckIcon, CopyIcon } from "@primer/octicons-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";

export function CopyButton() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy(event: MouseEvent<HTMLButtonElement>) {
    const codeBlock = event.currentTarget.closest("[data-code-block]");
    const text = codeBlock?.querySelector("pre")?.textContent ?? "";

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
    <>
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
    </>
  );
}
