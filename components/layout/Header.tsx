import { LinkExternalIcon, MarkGithubIcon, SearchIcon, XIcon } from "@primer/octicons-react";
import Link from "next/link";

import { site } from "@/lib/site";
import { getInitials } from "@/lib/utils";

import { ThemeToggle } from "./ThemeToggle";
import { UnderlineNav } from "./UnderlineNav";

const iconLinkClasses =
  "inline-flex size-8 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-bg-inset hover:text-fg-default";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-default bg-bg-subtle">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center gap-3 px-4 md:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 rounded-md">
          <span
            aria-hidden="true"
            className="flex size-8 items-center justify-center rounded-md bg-fg-default text-xs font-semibold text-bg-default"
          >
            {getInitials(site.name)}
          </span>
          <span className="hidden text-sm font-semibold text-fg-default sm:inline">
            {site.username}
          </span>
          <span className="sr-only">{`${site.name} — home`}</span>
        </Link>

        <span aria-hidden="true" className="hidden text-fg-muted sm:inline">
          /
        </span>
        <span className="hidden text-sm text-fg-muted md:inline">portfolio</span>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/repositories"
            aria-label="Search projects"
            className="hidden h-8 w-56 items-center gap-2 rounded-md border border-border-default bg-bg-inset px-3 text-sm text-fg-muted transition-colors hover:border-fg-muted hover:text-fg-default md:flex lg:w-72"
          >
            <SearchIcon size={16} aria-hidden="true" />
            <span>Search projects…</span>
          </Link>

          <Link
            href="/repositories"
            aria-label="Search projects"
            className="inline-flex size-8 items-center justify-center rounded-md border border-border-default bg-bg-inset text-fg-muted transition-colors hover:text-fg-default md:hidden"
          >
            <SearchIcon size={16} aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-1">
            <a
              href={site.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className={iconLinkClasses}
            >
              <MarkGithubIcon size={16} aria-hidden="true" />
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className={`${iconLinkClasses} hidden sm:inline-flex`}
            >
              <LinkExternalIcon size={16} aria-hidden="true" />
            </a>
            <a
              href={site.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X profile"
              className={`${iconLinkClasses} hidden sm:inline-flex`}
            >
              <XIcon size={16} aria-hidden="true" />
            </a>
          </div>

          <ThemeToggle />
        </div>
      </div>
      <UnderlineNav />
    </header>
  );
}
