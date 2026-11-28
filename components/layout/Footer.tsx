import { LinkExternalIcon, MarkGithubIcon, XIcon } from "@primer/octicons-react";
import { cacheLife } from "next/cache";

import { site } from "@/lib/site";

const socialLinkClasses =
  "inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-accent-fg";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");

  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-t border-border-default bg-bg-default">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-3 px-4 py-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between md:px-6">
        <p>
          © {currentYear} {site.name}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className={socialLinkClasses}
          >
            <MarkGithubIcon size={14} aria-hidden="true" />
            GitHub
          </a>
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={socialLinkClasses}
          >
            <LinkExternalIcon size={14} aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={site.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className={socialLinkClasses}
          >
            <XIcon size={14} aria-hidden="true" />X
          </a>
          <span aria-hidden="true">·</span>
          <p>Built with Next.js · Hosted on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
