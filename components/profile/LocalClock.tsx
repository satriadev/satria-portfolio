"use client";

import { useEffect, useState } from "react";

type LocalClockProps = {
  timezone: string;
};

export function LocalClock({ timezone }: LocalClockProps) {
  const [timeString, setTimeString] = useState<string>("");

  useEffect(() => {
    function update() {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: timezone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        setTimeString(formatted);
      } catch {
        setTimeString("");
      }
    }

    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, [timezone]);

  if (!timeString) {
    return <span>{timezone}</span>;
  }

  return (
    <span>
      {timezone} <span className="text-fg-muted">({timeString} local)</span>
    </span>
  );
}
