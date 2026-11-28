import Image from "next/image";

import { cn, getInitials } from "@/lib/utils";

type AvatarProps = {
  src?: string;
  alt: string;
  size?: number;
  priority?: boolean;
  className?: string;
};

export function Avatar({ src, alt, size = 32, priority = false, className }: AvatarProps) {
  const classes = cn("shrink-0 rounded-full border border-border-default", className);

  if (!src) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={cn(
          classes,
          "inline-flex items-center justify-center bg-bg-subtle font-semibold",
        )}
        style={{ width: size, height: size, fontSize: Math.max(12, Math.round(size * 0.35)) }}
      >
        {getInitials(alt)}
      </span>
    );
  }

  return (
    <Image src={src} alt={alt} width={size} height={size} priority={priority} className={classes} />
  );
}
