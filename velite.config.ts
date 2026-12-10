import rehypePrettyCode from "rehype-pretty-code";
import { defineCollection, defineConfig, s } from "velite";

const profile = defineCollection({
  name: "Profile",
  pattern: "profile.yaml",
  single: true,
  schema: s.object({
    name: s.string().min(1),
    username: s.string().min(1),
    avatar: s.string().min(1),
    bio: s.string(),
    status: s
      .object({
        emoji: s.string(),
        text: s.string(),
        busy: s.boolean().optional(),
      })
      .optional(),
    company: s.string().optional(),
    location: s.string(),
    timezone: s.string(),
    email: s.string().email(),
    website: s.string().url().optional(),
    socials: s.object({
      github: s.string().url(),
      linkedin: s.string().url().optional(),
      x: s.string().url().optional(),
    }),
    resumeUrl: s.string(),
    openToWork: s.boolean(),
  }),
});

const profileReadme = defineCollection({
  name: "ProfileReadme",
  pattern: "profile/readme.mdx",
  single: true,
  schema: s.object({
    body: s.mdx(),
  }),
});

const projects = defineCollection({
  name: "Project",
  pattern: "projects/*.mdx",
  schema: s
    .object({
      title: s.string().min(1),
      description: s.string().max(160),
      category: s.enum(["ai-ml", "web", "tools", "open-source", "client"]),
      visibility: s.enum(["public", "private"]),
      status: s.enum(["active", "archived"]),
      featured: s.boolean(),
      pinnedOrder: s.number().int().min(1).max(6).optional(),
      topics: s.array(s.string()),
      languages: s.record(s.string(), s.number()),
      role: s.string().optional(),
      repo: s.string().optional(),
      demoUrl: s.string().url().optional(),
      // Optional project mockup. Put the file in public/ and use a path such as "/projects/tanera.webp".
      cover: s
        .string()
        .regex(
          /^\/[^\s]+\.(?:png|jpe?g|webp|avif)$/i,
          "cover must be a local image path, for example /projects/tanera.webp",
        )
        .optional(),
      startDate: s.isodate(),
      updatedAt: s.isodate(),
      body: s.mdx(),
    })
    .transform((data, { meta }) => {
      const filename = meta.path.split("/").pop() ?? "";
      const slug = filename.replace(/\.mdx$/, "");
      return {
        ...data,
        slug,
      };
    }),
});

const experiences = defineCollection({
  name: "Experience",
  pattern: "experience.yaml",
  schema: s.object({
    id: s.string().min(1),
    company: s.string().min(1),
    role: s.string().min(1),
    type: s.enum(["full-time", "contract", "freelance", "internship"]),
    location: s.string().optional(),
    start: s.string().regex(/^\d{4}-\d{2}$/, "Start date must be in YYYY-MM format"),
    end: s
      .string()
      .regex(/^\d{4}-\d{2}$/, "End date must be in YYYY-MM format")
      .optional(),
    summary: s.string().min(1),
    highlights: s.array(s.string()),
    tech: s.array(s.string()),
  }),
});

export default defineConfig({
  root: "content",
  strict: true,
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:8].[ext]",
    clean: true,
    format: "esm",
  },
  collections: {
    profile,
    profileReadme,
    projects,
    experiences,
  },
  mdx: {
    rehypePlugins: [
      [
        rehypePrettyCode as never,
        {
          theme: {
            light: "github-light-high-contrast",
            dark: "github-dark",
          },
          keepBackground: false,
        },
      ],
    ],
  },
});
