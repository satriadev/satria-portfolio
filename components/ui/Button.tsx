import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "default" | "primary" | "invisible";
type ButtonSize = "sm" | "md";

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "border-border-default bg-bg-subtle text-fg-default hover:border-fg-muted hover:bg-bg-inset",
  primary:
    "border-transparent bg-success-emphasis text-fg-on-emphasis hover:brightness-95 active:brightness-90",
  invisible:
    "border-transparent bg-transparent text-accent-fg hover:bg-accent-subtle active:brightness-95",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-7 gap-1.5 px-2.5 text-xs",
  md: "h-8 gap-2 px-3.5 text-sm",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-md border font-medium transition-[background-color,border-color,filter,color] disabled:cursor-not-allowed disabled:opacity-60";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & { href?: undefined };

type ButtonLinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "className" | "children"> & { href: string };

export function Button(props: ButtonProps | ButtonLinkProps) {
  if (typeof props.href === "string") {
    const { variant = "default", size = "md", className, children, href, ...rest } = props;

    return (
      <Link
        href={href}
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const { variant = "default", size = "md", className, children, ...rest } = props;

  return (
    <button
      type="button"
      className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}
