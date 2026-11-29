import Image from "next/image";

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  priority?: boolean;
};

export function Figure({
  src,
  alt,
  caption,
  width = 1200,
  height = 675,
  priority = false,
}: FigureProps) {
  return (
    <figure className="my-6">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full rounded-md border border-border-default bg-bg-subtle"
      />
      {caption ? (
        <figcaption className="mt-2 text-center text-xs text-fg-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
