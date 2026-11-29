"use client";

import { useSyncExternalStore } from "react";

import { formatFullDate, formatRelativeDate } from "@/lib/utils";

type RelativeTimeProps = {
  date: string | Date;
  prefix?: string;
  className?: string;
};

const emptySubscribe = () => () => {};

export function RelativeTime({ date, prefix, className }: RelativeTimeProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const full = formatFullDate(date);
  const text = isClient ? formatRelativeDate(date) : full;
  const iso = typeof date === "string" ? date : date.toISOString();

  return (
    <time dateTime={iso} title={full} className={className}>
      {prefix ? `${prefix} ` : ""}
      {text}
    </time>
  );
}
