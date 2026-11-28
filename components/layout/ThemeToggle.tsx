"use client";

import {
  CheckIcon,
  ChevronDownIcon,
  DeviceDesktopIcon,
  MoonIcon,
  SunIcon,
} from "@primer/octicons-react";
import { useTheme } from "next-themes";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

const options = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: DeviceDesktopIcon },
] as const;

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const CurrentIcon = mounted && resolvedTheme === "dark" ? MoonIcon : SunIcon;

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label="Change theme"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-8 items-center gap-1 rounded-md border border-border-default bg-bg-subtle px-2 text-fg-default transition-colors hover:bg-bg-inset"
      >
        <CurrentIcon size={16} aria-hidden="true" />
        <ChevronDownIcon size={12} aria-hidden="true" />
      </button>

      {open ? (
        <div
          id={menuId}
          role="group"
          aria-label="Theme"
          className="absolute right-0 z-50 mt-2 w-40 rounded-md border border-border-default bg-bg-default p-1 shadow-lg"
        >
          {options.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => {
                setTheme(value);
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-fg-default transition-colors hover:bg-bg-subtle"
            >
              <Icon size={16} className="text-fg-muted" aria-hidden="true" />
              <span className="flex-1">{label}</span>
              {theme === value ? (
                <CheckIcon size={16} className="text-accent-fg" aria-hidden="true" />
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
