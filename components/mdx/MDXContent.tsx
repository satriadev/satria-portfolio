import type { ComponentPropsWithoutRef, ReactNode } from "react";
import * as runtime from "react/jsx-runtime";

type MDXComponents = Record<
  string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  React.ComponentType<any>
>;

const sharedComponents: MDXComponents = {};

function evaluateMDX(code: string): {
  default: React.ComponentType<{ components?: MDXComponents }>;
} {
  const runner = new Function(code);
  return runner({ ...runtime });
}

export type MDXContentProps = {
  code: string;
  components?: MDXComponents;
  children?: ReactNode;
} & ComponentPropsWithoutRef<"div">;

export function MDXContent({ code, components, ...props }: MDXContentProps) {
  const Component = evaluateMDX(code).default;
  return <Component components={{ ...sharedComponents, ...components }} {...props} />;
}
