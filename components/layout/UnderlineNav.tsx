"use client";

import { GitCommitIcon, HomeIcon, RepoIcon } from "@primer/octicons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigation } from "@/lib/site";
import { cn } from "@/lib/utils";

const icons = {
  "/": HomeIcon,
  "/repositories": RepoIcon,
  "/experience": GitCommitIcon,
} as const;

export function UnderlineNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="border-b border-border-default bg-bg-default">
      <div className="mx-auto flex w-full max-w-[1280px] items-center gap-1 overflow-x-auto px-4 md:px-6">
        {navigation.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = icons[item.href];

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex h-12 shrink-0 items-center gap-2 px-3 text-sm transition-colors",
                active ? "font-semibold text-fg-default" : "text-fg-muted hover:text-fg-default",
              )}
            >
              <Icon
                size={16}
                aria-hidden="true"
                className={active ? "text-fg-default" : "text-fg-muted"}
              />
              {item.label}
              {active ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-tab-underline"
                />
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
