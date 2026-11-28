// Site configuration synchronized with content/profile.yaml
// TODO: Replace with your customized portfolio details.
export const site = {
  name: "Satria Mahatama",
  username: "satriadev",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://satria.dev",
  description:
    "Personal portfolio of Satria Mahatama, a Software & AI Engineer passionate about LLMs, developer tooling, and accessible interfaces.",
  socials: {
    github: "https://github.com/satriadev",
    linkedin: "https://www.linkedin.com/in/satriadev",
    x: "https://x.com/satriadev",
  },
} as const;

export const navigation = [
  { label: "Overview", href: "/" },
  { label: "Repositories", href: "/repositories" },
  { label: "Experience", href: "/experience" },
] as const;

export type NavigationItem = (typeof navigation)[number];
