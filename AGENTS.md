# AGENTS.md — Portfolio bertema GitHub

## Konteks
- Spesifikasi lengkap ada di `PRD.md`. Baca dulu sebelum mengerjakan apa pun.
- Stack: Next.js 16 (App Router), React 19.2, TypeScript strict, Tailwind v4, Velite, pnpm, deploy Vercel.
- Sebelum memakai API Next.js, baca dokumentasi versi lokal yang ditunjuk blok Next.js di file ini.

## Cara kerja
- Kerjakan per fase sesuai PRD bagian 12. Selesai satu fase → jalankan pengecekan → commit → laporkan ringkas → tunggu konfirmasi.
- Jika spesifikasi ambigu atau bertentangan, tanyakan; jangan menebak untuk keputusan yang sulit dibatalkan.
- Jangan menambah dependensi di luar PRD bagian 4 tanpa izin.
- Perubahan kecil dan fokus; jangan refactor bagian yang tidak diminta.

## Perintah
- `pnpm dev` — server development
- `pnpm lint` — ESLint (jangan pakai `next lint`, sudah dihapus)
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm test` — Vitest; `pnpm test:e2e` — Playwright
- `pnpm build` — Velite + next build
- Wajib lulus sebelum commit: `pnpm lint && pnpm typecheck && pnpm build`

## Konvensi kode
- Server Component secara default; `"use client"` hanya untuk komponen interaktif kecil.
- `params`/`searchParams` selalu di-`await`.
- Warna hanya lewat token CSS (`var(--...)` / kelas Tailwind dari `@theme`). Dilarang hex langsung di komponen.
- Ikon hanya dari `@primer/octicons-react`.
- Dilarang memakai logo Octocat, wordmark GitHub, atau menyalin teks UI GitHub kata per kata.
- Nama file komponen PascalCase, util camelCase; satu komponen per file.
- Data GitHub hanya lewat `lib/github.ts` (server-only) dan harus punya fallback snapshot.
- Setiap konten baru divalidasi skema Velite; jangan melemahkan skema agar build lulus.
- Teks UI dalam bahasa Inggris; konten mengikuti file di `content/`.
- Aksesibilitas: label untuk semua kontrol, focus ring terlihat, satu `<h1>` per halaman.

## Git
- Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`.
- Jangan commit `.env*` selain `.env.example`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->