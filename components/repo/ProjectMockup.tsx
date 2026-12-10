import Image from "next/image";

import { cn } from "@/lib/utils";

type ProjectMockupProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function ProjectMockup({
  src,
  alt,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 256px, (min-width: 640px) 224px, 100vw",
}: ProjectMockupProps) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border-default bg-bg-subtle shadow-xs",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top"
      />
    </div>
  );
}
