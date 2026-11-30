import { z } from "zod";

import type { ContributionLevel } from "./github-types";

export const CONTRIBUTION_LEVEL = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const satisfies Record<string, ContributionLevel>;

const ContributionLevelSchema = z.enum([
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
]);

export const GitHubContributionDaySchema = z.object({
  date: z.string().min(1),
  contributionCount: z.number().int().nonnegative(),
  contributionLevel: ContributionLevelSchema,
});

const TotalCountSchema = z.object({
  totalCount: z.number().int().nonnegative(),
});

export const GitHubUserSchema = z.object({
  followers: TotalCountSchema,
  following: TotalCountSchema,
  repositories: TotalCountSchema,
  contributionsCollection: z.object({
    contributionCalendar: z.object({
      totalContributions: z.number().int().nonnegative(),
      weeks: z.array(
        z.object({
          contributionDays: z.array(GitHubContributionDaySchema),
        }),
      ),
    }),
  }),
});

export const GitHubRepoSchema = z.object({
  stargazerCount: z.number().int().nonnegative(),
  forkCount: z.number().int().nonnegative(),
  pushedAt: z.string().nullable(),
  primaryLanguage: z.object({ name: z.string().min(1) }).nullable(),
});

export const GitHubEnvelopeSchema = z.object({
  data: z.record(z.string(), z.unknown()).nullish(),
  errors: z
    .array(
      z
        .object({
          message: z.string(),
          type: z.string().optional(),
        })
        .nullish(),
    )
    .nullish(),
});

export type GitHubUser = z.infer<typeof GitHubUserSchema>;
export type GitHubRepo = z.infer<typeof GitHubRepoSchema>;

export function formatZodError(error: z.ZodError): string {
  const issue = error.issues[0];
  if (!issue) return "unknown validation error";
  const path = issue.path.map(String).join(".") || "root";
  return `${path}: ${issue.message}`;
}
