import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { MarkdownBody } from "@/components/mdx/MarkdownBody";
import { Avatar } from "@/components/ui/Avatar";
import { Box } from "@/components/ui/Box";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Label } from "@/components/ui/Label";
import { Tooltip } from "@/components/ui/Tooltip";
import { TopicTag } from "@/components/ui/TopicTag";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const colorTokens = [
  { token: "--bg-default", label: "Background default" },
  { token: "--bg-subtle", label: "Background subtle" },
  { token: "--bg-inset", label: "Background inset" },
  { token: "--border-default", label: "Border default" },
  { token: "--border-muted", label: "Border muted" },
  { token: "--fg-default", label: "Foreground default" },
  { token: "--fg-muted", label: "Foreground muted" },
  { token: "--accent-fg", label: "Accent foreground" },
  { token: "--accent-subtle", label: "Accent subtle" },
  { token: "--success-emphasis", label: "Success emphasis" },
  { token: "--attention-fg", label: "Attention foreground" },
  { token: "--done-fg", label: "Done foreground" },
  { token: "--danger-fg", label: "Danger foreground" },
  { token: "--tab-underline", label: "Tab underline" },
];

const contributionTokens = [
  "--contribution-0",
  "--contribution-1",
  "--contribution-2",
  "--contribution-3",
  "--contribution-4",
];

function ColorSwatch({ token, label }: Readonly<{ token: string; label: string }>) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-border-default p-2">
      <span
        aria-hidden="true"
        className="size-8 shrink-0 rounded border border-border-default"
        style={{ backgroundColor: `var(${token})` }}
      />
      <span className="min-w-0">
        <span className="block truncate text-xs font-medium text-fg-default">{label}</span>
        <code className="block truncate text-[11px] text-fg-muted">{token}</code>
      </span>
    </div>
  );
}

function ThemePanel({ theme }: Readonly<{ theme: "light" | "dark" }>) {
  return (
    <div
      data-theme={theme}
      className="rounded-md border border-border-default bg-bg-default p-4 text-fg-default"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold capitalize">{theme} theme</h2>
        <code className="text-xs text-fg-muted">data-theme=&quot;{theme}&quot;</code>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="primary" size="sm">
            Primary
          </Button>
          <Button size="sm">Default</Button>
          <Button variant="invisible" size="sm">
            Invisible
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Label visibility="public" />
          <Label visibility="private" />
          <Label visibility="archived" />
          <Counter>12</Counter>
          <TopicTag>nextjs</TopicTag>
          <TopicTag>llm</TopicTag>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Avatar alt="Satria Mahatama" size={40} />
          <Tooltip label="Tooltip on hover or focus">
            <Button size="sm">Focus me</Button>
          </Tooltip>
        </div>

        <Box title="README.md">
          <p className="text-sm text-fg-muted">Box body content with a bordered header.</p>
        </Box>

        <div className="flex items-center gap-1" aria-label="Contribution levels">
          {contributionTokens.map((token, index) => (
            <span
              key={token}
              aria-hidden="true"
              className="size-3 rounded-sm"
              style={{ backgroundColor: `var(${token})` }}
              title={`Level ${index}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-[1280px] space-y-10 px-4 py-8 md:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold text-fg-default">Design system</h1>
        <p className="max-w-2xl text-sm text-fg-muted">
          Development-only reference for the GitHub-inspired tokens and components. Open this page
          in both themes and compare the two panels below.
        </p>
      </header>

      <section aria-labelledby="colors-heading" className="space-y-4">
        <h2 id="colors-heading" className="text-lg font-semibold text-fg-default">
          Color tokens
        </h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {colorTokens.map(({ token, label }) => (
            <ColorSwatch key={token} token={token} label={label} />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 rounded-md border border-border-default p-3">
          <span className="text-xs font-medium text-fg-muted">Contribution graph</span>
          {contributionTokens.map((token, index) => (
            <span
              key={token}
              aria-hidden="true"
              className="size-4 rounded-sm"
              style={{ backgroundColor: `var(${token})` }}
              title={`Level ${index}`}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="themes-heading" className="space-y-4">
        <h2 id="themes-heading" className="text-lg font-semibold text-fg-default">
          Components in both themes
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <ThemePanel theme="light" />
          <ThemePanel theme="dark" />
        </div>
      </section>

      <section aria-labelledby="type-heading" className="space-y-4">
        <h2 id="type-heading" className="text-lg font-semibold text-fg-default">
          Typography
        </h2>
        <div className="space-y-3 rounded-md border border-border-default bg-bg-default p-4">
          <p className="text-2xl font-semibold leading-tight text-fg-default">
            Profile title · 24/600
          </p>
          <p className="text-xl font-light text-fg-muted">username · 20/300</p>
          <p className="text-sm text-fg-default">Body copy · 14/400</p>
          <p className="font-mono text-sm text-fg-default">
            const language = &quot;TypeScript&quot;;
          </p>
          <p className="text-xs text-fg-muted">Meta text · 12/400 muted</p>
        </div>
      </section>

      <section aria-labelledby="markdown-heading" className="space-y-4">
        <h2 id="markdown-heading" className="text-lg font-semibold text-fg-default">
          Markdown body
        </h2>
        <Box
          title={
            <span>
              <span className="font-normal text-fg-muted">username /</span> README.md
            </span>
          }
          bodyClassName="p-6"
        >
          <MarkdownBody>
            <h2>About me</h2>
            <p>
              I build software and AI systems. This paragraph demonstrates the README typography,
              including <a href="#markdown-heading">links</a>, <strong>strong text</strong>, and{" "}
              <code>inline code</code>.
            </p>
            <h3>Current focus</h3>
            <ul>
              <li>Retrieval-augmented generation pipelines</li>
              <li>Developer tools with strong typing</li>
              <li>Accessible, fast web interfaces</li>
            </ul>
            <blockquote>
              <p>A blockquote styled like a README note, using muted text and a left border.</p>
            </blockquote>
            <h4>Example</h4>
            <pre>
              <code>{`export function greet(name: string) {
  return \`Hello, \${name}\`;
}`}</code>
            </pre>
            <table>
              <thead>
                <tr>
                  <th>Layer</th>
                  <th>Technology</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Framework</td>
                  <td>Next.js</td>
                </tr>
                <tr>
                  <td>Language</td>
                  <td>TypeScript</td>
                </tr>
              </tbody>
            </table>
            <p>
              Keyboard shortcut: <kbd>⌘K</kbd>
            </p>
          </MarkdownBody>
        </Box>
      </section>

      <section aria-labelledby="layout-heading" className="space-y-4">
        <h2 id="layout-heading" className="text-lg font-semibold text-fg-default">
          Layout
        </h2>
        <p className="max-w-2xl text-sm text-fg-muted">
          The header, underline navigation, and footer on this page come from the shared root
          layout. Resize the viewport to check the 544, 768, 1012, and 1280 px breakpoints.
        </p>
      </section>
    </div>
  );
}
