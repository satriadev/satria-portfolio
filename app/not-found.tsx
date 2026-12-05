import { HomeIcon, RepoIcon } from "@primer/octicons-react";

import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center px-4 py-20 text-center md:px-6">
      <span className="flex size-14 items-center justify-center rounded-full border border-border-default bg-bg-subtle text-fg-muted">
        <RepoIcon size={28} aria-hidden="true" />
      </span>
      <p className="mt-6 font-mono text-sm text-fg-muted">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-fg-default">This page could not be found</h1>
      <p className="mt-3 max-w-md text-sm text-fg-muted">
        The page you are looking for may have been moved, renamed, or never existed.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Button href="/" variant="primary">
          <HomeIcon size={16} aria-hidden="true" />
          Back to overview
        </Button>
        <Button href="/repositories">
          <RepoIcon size={16} aria-hidden="true" />
          Browse repositories
        </Button>
      </div>
    </div>
  );
}
