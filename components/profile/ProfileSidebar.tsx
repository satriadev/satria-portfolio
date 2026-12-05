import {
  ClockIcon,
  DownloadIcon,
  LinkExternalIcon,
  LinkIcon,
  LocationIcon,
  MailIcon,
  OrganizationIcon,
  PeopleIcon,
} from "@primer/octicons-react";
import Image from "next/image";
import Link from "next/link";

import { LocalClock } from "@/components/profile/LocalClock";
import { Button } from "@/components/ui/Button";
import type { Profile } from "@/lib/content";
import type { ProfileStats } from "@/lib/github";

type ProfileSidebarProps = {
  profile: Profile;
  stats: ProfileStats;
};

export function ProfileSidebar({ profile, stats }: ProfileSidebarProps) {
  return (
    <aside aria-label="Profile information" className="w-full md:w-[296px] md:shrink-0">
      <div className="flex items-center gap-4 md:block">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-full border border-border-default bg-bg-subtle shadow-sm md:aspect-square md:size-auto md:w-full md:max-w-[260px]">
          <Image
            src={profile.avatar}
            alt={profile.name}
            fill
            sizes="(min-width: 768px) 260px, 80px"
            priority
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1 md:mt-4 md:flex-none">
          <h1 className="truncate text-xl font-semibold leading-tight text-fg-default md:text-2xl">
            {profile.name}
          </h1>
          <p className="truncate text-base font-light text-fg-muted md:text-xl">
            @{profile.username}
          </p>

          {profile.status && (
            <div className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-border-default bg-bg-subtle px-2 py-0.5 text-xs text-fg-default md:mt-3 md:gap-2 md:rounded-md md:px-3 md:py-1.5">
              <span aria-hidden="true" className="text-sm">
                {profile.status.emoji}
              </span>
              <span className="truncate">{profile.status.text}</span>
            </div>
          )}
        </div>
      </div>

      {/* Bio */}
      <p className="mt-3 text-sm text-fg-default">{profile.bio}</p>

      {/* Primary actions */}
      <div className="mt-4 flex flex-col gap-2">
        <Button
          variant="primary"
          href={`mailto:${profile.email}?subject=Project%20Inquiry`}
          className="w-full text-center"
        >
          Hire me
        </Button>
        <Button href={profile.resumeUrl} download="resume.pdf" className="w-full text-center">
          <DownloadIcon size={14} className="text-fg-muted" />
          <span>Download CV</span>
        </Button>
      </div>

      {/* Followers & Following */}
      <div className="mt-4 flex items-center gap-3 text-xs text-fg-muted">
        <Link
          href={`${profile.socials.github}?tab=followers`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-accent-fg"
        >
          <PeopleIcon size={14} />
          <strong className="font-semibold text-fg-default">{stats.followers}</strong>
          <span>followers</span>
        </Link>
        <span>·</span>
        <Link
          href={`${profile.socials.github}?tab=following`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent-fg"
        >
          <strong className="font-semibold text-fg-default">{stats.following}</strong>
          <span> following</span>
        </Link>
      </div>

      {/* Metadata list */}
      <div className="mt-4 space-y-2 border-t border-border-default pt-4 text-xs text-fg-default">
        {profile.company && (
          <div className="flex items-center gap-2">
            <OrganizationIcon size={16} className="shrink-0 text-fg-muted" />
            <span className="truncate">{profile.company}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <LocationIcon size={16} className="shrink-0 text-fg-muted" />
          <span className="truncate">{profile.location}</span>
        </div>

        <div className="flex items-center gap-2">
          <ClockIcon size={16} className="shrink-0 text-fg-muted" />
          <div className="truncate">
            <LocalClock timezone={profile.timezone} />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <MailIcon size={16} className="shrink-0 text-fg-muted" />
          <a
            href={`mailto:${profile.email}`}
            className="truncate text-fg-default hover:text-accent-fg hover:underline"
          >
            {profile.email}
          </a>
        </div>

        {profile.website && (
          <div className="flex items-center gap-2">
            <LinkIcon size={16} className="shrink-0 text-fg-muted" />
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-accent-fg hover:underline"
            >
              {profile.website.replace(/^https?:\/\//, "")}
            </a>
          </div>
        )}

        {profile.socials.linkedin && (
          <div className="flex items-center gap-2">
            <LinkExternalIcon size={16} className="shrink-0 text-fg-muted" />
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-accent-fg hover:underline"
            >
              LinkedIn
            </a>
          </div>
        )}

        {profile.socials.x && (
          <div className="flex items-center gap-2">
            <LinkExternalIcon size={16} className="shrink-0 text-fg-muted" />
            <a
              href={profile.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-accent-fg hover:underline"
            >
              X / Twitter
            </a>
          </div>
        )}
      </div>
    </aside>
  );
}
