# PRD — Portfolio Web Bertema GitHub (Next.js + Vercel)

## 1. Ringkasan & tujuan

Produk ini adalah web portfolio pribadi untuk seorang Software & AI Engineer. Tampilannya terinspirasi antarmuka GitHub: halaman profil, daftar repositori, README proyek, dan contribution graph. Dibangun dengan Next.js (App Router) dan di-deploy ke Vercel.

Tema ini *terinspirasi* GitHub, bukan klon. Jangan memakai logo Octocat, wordmark "GitHub", atau aset merek GitHub lain sebagai identitas situs. Ikon Octicons (lisensi MIT) dan font open-source GitHub boleh dipakai.

**Tujuan produk**

1. Recruiter atau klien paham siapa pemilik situs, keahliannya, dan proyek unggulannya dalam waktu kurang dari 30 detik.
2. Proyek AI dan software tampil dalam format yang langsung familiar bagi engineer.
3. Konten mudah diperbarui: menambah proyek cukup dengan menambah satu file MDX, tanpa mengubah kode.
4. Situs cepat, aksesibel, dan ramah SEO sejak hari pertama.

**Metrik sukses**

| Metrik | Target |
| --- | --- |
| Lighthouse Performance (mobile) | ≥ 90 |
| Lighthouse Accessibility, Best Practices, SEO | ≥ 95 |
| Largest Contentful Paint (LCP) | < 2,5 detik |
| Cumulative Layout Shift (CLS) | < 0,1 |
| Interaction to Next Paint (INP) | < 200 ms |
| Waktu menambah proyek baru | < 10 menit, tanpa menyentuh kode |

## 2. Target pengguna & user stories

Pengunjung utama adalah recruiter dan hiring manager; tampilan bergaya GitHub dipilih karena mereka (terutama yang teknis) sudah terbiasa membaca profil GitHub.

| Persona | Kebutuhan utama | Halaman yang paling penting |
| --- | --- | --- |
| Recruiter / HR | Ringkasan cepat: peran, pengalaman, lokasi, status open-to-work, CV | Overview, Experience, unduh CV |
| Hiring manager / engineer | Bukti kemampuan teknis: kode, arsitektur, hasil proyek AI | Repositories, detail proyek, contribution graph |
| Klien freelance | Contoh hasil kerja, cara menghubungi | Proyek unggulan, Contact |
| Pemilik situs (Anda) | Menambah dan mengubah konten dengan cepat | File di folder `content/` |

**User stories**

- Sebagai recruiter, saya ingin melihat nama, peran, lokasi, dan status "open to work" di atas lipatan layar, agar bisa menilai relevansi dalam hitungan detik.
- Sebagai recruiter, saya ingin mengunduh CV dalam format PDF dengan satu klik.
- Sebagai hiring manager, saya ingin mencari dan memfilter proyek berdasarkan kategori (misalnya AI/ML) dan bahasa pemrograman, seperti di tab Repositories GitHub.
- Sebagai hiring manager, saya ingin membuka halaman proyek yang berisi README lengkap: masalah, solusi, arsitektur, stack, hasil, dan tautan demo atau repo.
- Sebagai engineer, saya ingin melihat aktivitas GitHub asli (contribution graph) sebagai bukti konsistensi.
- Sebagai pengunjung, saya ingin beralih antara tema terang dan gelap, dan pilihan saya diingat.
- Sebagai pengguna keyboard, saya ingin menavigasi seluruh situs tanpa mouse, termasuk melalui command palette (⌘K / Ctrl+K).
- Sebagai pemilik situs, saya ingin menambah proyek baru cukup dengan membuat satu file `.mdx`, lalu push ke Git, dan Vercel men-deploy otomatis.

## 3. Ruang lingkup

MVP (P0) adalah situs statis-dominan dengan lima halaman inti, tema terang/gelap, dan integrasi data GitHub. Fitur P1 dikerjakan setelah MVP live; P2 opsional.

| Fitur | Prioritas | Catatan |
| --- | --- | --- |
| Overview (halaman profil + README "About me") | P0 | Halaman utama `/` |
| Repositories (daftar proyek + cari/filter/sort) | P0 | `/repositories` |
| Detail proyek bergaya halaman repo + README | P0 | `/repositories/[slug]` |
| Experience bergaya commit history | P0 | `/experience` |
| Contribution graph dari data GitHub asli | P0 | Dengan fallback statis |
| Tema terang/gelap/sistem | P0 | Mengikuti `prefers-color-scheme` secara default |
| Unduh CV (PDF statis) | P0 | `/resume.pdf` |
| SEO: metadata, sitemap, robots, OG image dinamis | P0 |  |
| Halaman 404 bergaya GitHub | P0 | Copy buatan sendiri, bukan teks asli GitHub |
| Command palette ⌘K | P1 | Navigasi halaman, proyek, ganti tema |
| Blog bergaya Discussions/Issues | P1 | `/blog`, `/blog/[slug]` |
| Form kontak (Server Action + email) | P1 | MVP cukup `mailto:` |
| Halaman Stack/Skills bergaya tab "Stars" | P1 |  |
| Achievements (sertifikasi, penghargaan) sebagai badge | P2 |  |
| Gists (snippet kode/prompt) | P2 |  |
| Dwibahasa ID/EN | P2 | Lihat pertanyaan terbuka |

**Di luar cakupan (jangan dikerjakan)**

- Autentikasi, akun pengguna, atau dashboard admin.
- Database dan backend custom; semua konten berasal dari file di repo dan GitHub API.
- CMS headless (Sanity, Contentful, dan sejenisnya).
- Komentar, like, atau fitur sosial lain.
- Meniru fungsi GitHub yang tidak relevan (issues sungguhan, pull request, file browser kode).

## 4. Tech stack

Gunakan Next.js 16.x versi stable terbaru (16.3 dirilis 3 Agustus 2026) dengan App Router, TypeScript strict, dan Tailwind CSS v4. Agent tidak boleh menambah dependensi di luar tabel ini tanpa bertanya dulu.

| Area | Pilihan | Catatan |
| --- | --- | --- |
| Framework | Next.js 16.x (App Router), React 19.2 | Turbopack sudah default untuk dev dan build |
| Runtime | Node.js ≥ 20.9 (disarankan 22 LTS) | Batas minimum Next.js 16 |
| Bahasa | TypeScript ≥ 5.1, `strict: true` | Tanpa `any` kecuali ada komentar alasannya |
| Package manager | pnpm | Lockfile wajib di-commit |
| Styling | Tailwind CSS v4 + CSS variables (design token) | Warna hanya lewat token, tanpa hex di komponen |
| Tema | `next-themes` | `attribute="data-theme"`, default `system` |
| Ikon | `@primer/octicons-react` | Set ikon resmi GitHub, lisensi MIT |
| Font | Mona Sans (UI), Monaspace Neon (kode) via `next/font/local` | Font open-source GitHub, lisensi SIL OFL |
| Konten | MDX + Velite (skema Zod, output bertipe) | Lihat bagian 7 |
| Syntax highlight | Shiki via `rehype-pretty-code` | Tema `github-light` dan `github-dark` |
| Markdown styling | Kelas `.markdown-body` buatan sendiri, mengikuti gaya README GitHub | Boleh merujuk `github-markdown-css` (MIT) |
| Data GitHub | GitHub GraphQL + REST API via `fetch` di server | Lihat bagian 8 |
| Command palette (P1) | `cmdk` |  |
| Animasi | CSS transitions; View Transitions React 19.2 bila perlu | Tanpa Framer Motion di MVP |
| OG image | `next/og` (`ImageResponse`) | Per halaman proyek |
| Lint & format | ESLint (flat config) + Prettier, atau Biome | `next lint` sudah dihapus di Next.js 16; jalankan ESLint langsung |
| Testing | Vitest (unit), Playwright (e2e smoke) |  |
| Analytics | `@vercel/analytics`, `@vercel/speed-insights` |  |
| Email kontak (P1) | Resend via Server Action | MVP memakai `mailto:` |

**Catatan Next.js 16 yang wajib diikuti agent**

- `params` dan `searchParams` bersifat async: selalu `await params`.
- File `middleware.ts` sudah deprecated; jika butuh, pakai `proxy.ts`. Situs ini seharusnya tidak membutuhkannya.
- Caching bersifat opt-in lewat direktif `"use cache"` + `cacheLife()` dengan `cacheComponents: true` di `next.config.ts`.
- `revalidateTag()` kini butuh argumen kedua (profil `cacheLife`).
- Gambar lokal dengan query string butuh `images.localPatterns`; gambar remote memakai `images.remotePatterns` (avatar GitHub: `avatars.githubusercontent.com`).
- Sejak 16.3, `next dev` menulis blok `AGENTS.md` yang menunjuk ke dokumentasi Next.js sesuai versi di `node_modules`. Agent wajib membaca dokumentasi itu sebelum memakai API Next.js.

## 5. Sistem desain bertema GitHub

Semua warna, radius, dan ukuran didefinisikan sekali sebagai CSS variables di `app/globals.css`, lalu dipetakan ke Tailwind v4 lewat `@theme`. Komponen hanya memakai token, sehingga mode terang/gelap otomatis benar.

**Token warna** (nilai referensi dari Primer "light default" dan "dark default"; agent boleh mencocokkan ulang dengan paket `@primer/primitives`)

| Token | Fungsi | Light | Dark |
| --- | --- | --- | --- |
| `--bg-default` | Latar halaman | `#ffffff` | `#0d1117` |
| `--bg-subtle` | Header, panel, kotak kode | `#f6f8fa` | `#161b22` |
| `--bg-inset` | Input, area tertekan | `#f6f8fa` | `#010409` |
| `--border-default` | Garis kotak dan kartu | `#d0d7de` | `#30363d` |
| `--border-muted` | Pemisah halus | `#d8dee4` | `#21262d` |
| `--fg-default` | Teks utama | `#1f2328` | `#e6edf3` |
| `--fg-muted` | Teks sekunder, meta | `#656d76` | `#7d8590` |
| `--accent-fg` | Link, tab aktif, topic label | `#0969da` | `#4493f8` |
| `--accent-subtle` | Latar topic label | `#ddf4ff` | `#388bfd26` |
| `--success-emphasis` | Tombol utama ("Hire me") | `#1f883d` | `#238636` |
| `--attention-fg` | Badge peringatan | `#9a6700` | `#d29922` |
| `--done-fg` | Badge ungu (selesai/merged) | `#8250df` | `#a371f7` |
| `--danger-fg` | Error | `#d1242f` | `#f85149` |
| `--tab-underline` | Garis bawah tab aktif | `#fd8c73` | `#f78166` |

**Warna contribution graph** (level 0 sampai 4)

| Level | Light | Dark |
| --- | --- | --- |
| 0 | `#ebedf0` | `#161b22` |
| 1 | `#9be9a8` | `#0e4429` |
| 2 | `#40c463` | `#006d32` |
| 3 | `#30a14e` | `#26a641` |
| 4 | `#216e39` | `#39d353` |

**Tipografi & ukuran**

- Font UI: Mona Sans, fallback system stack (`-apple-system, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif`). Font kode: Monaspace Neon, fallback `ui-monospace, SFMono-Regular, Menlo, monospace`.
- Ukuran dasar 14 px (seperti GitHub); judul profil 24 px/600; username 20 px/300 warna muted; judul README 32 px dengan garis bawah.
- Radius 6 px untuk kotak, tombol, input; avatar bulat penuh; topic label berbentuk pill.
- Spasi kelipatan 4 px (4, 8, 16, 24, 32).
- Breakpoint mengikuti Primer: 544, 768, 1012, 1280 px. Lebar maksimum konten 1280 px.

**Layout global**

- Header setinggi 64 px, latar `--bg-subtle`, garis bawah `--border-default`. Isi: logo/inisial sendiri (bukan Octocat), breadcrumb `username`, kolom pencarian bergaya GitHub yang membuka command palette, tombol tema, ikon tautan GitHub/LinkedIn.
- Tab navigasi (UnderlineNav) di bawah header: Overview, Repositories, Experience, Blog (P1). Setiap tab boleh punya counter abu-abu, misalnya jumlah proyek. Tab aktif bergaris bawah oranye `--tab-underline`.
- Halaman profil memakai dua kolom pada ≥ 768 px: sidebar kiri 296 px (avatar 260 px, nama, username, bio, tombol utama, meta) dan konten kanan. Di bawah 768 px, sidebar menjadi blok horizontal ringkas di atas konten.
- Footer satu baris: © tahun, nama, tautan sosial, "Built with Next.js · Hosted on Vercel".

**Komponen inti**

| Komponen | Meniru elemen GitHub | Dipakai di |
| --- | --- | --- |
| `Header`, `UnderlineNav`, `Counter` | Header dan tab profil | Semua halaman |
| `ProfileSidebar`, `Avatar` | Sidebar profil | Overview |
| `Button` (default, primary, invisible) | Tombol Primer | Semua halaman |
| `Box` (kotak berbingkai dengan header opsional) | Panel README | Overview, detail proyek |
| `RepoCard` | Kartu pinned repository | Overview |
| `RepoListItem` | Baris di tab Repositories | Repositories |
| `TopicTag`, `Label` (Public/Private/Archived) | Topic dan visibility label | Repositories, detail |
| `LanguageDot`, `LanguageBar` | Titik warna bahasa, bar komposisi bahasa | Kartu dan detail proyek |
| `ContributionGraph` | Grid kontribusi 53 minggu × 7 hari | Overview |
| `CommitTimeline` | Daftar commit dikelompokkan per tanggal | Experience |
| `MarkdownBody` | Gaya README | Overview, detail proyek, blog |
| `CommandPalette` (P1) | Command palette GitHub | Global |

**Pemetaan konsep GitHub ke konten portfolio**

| Elemen GitHub | Isi di portfolio |
| --- | --- |
| Profile README | "About me": ringkasan, fokus saat ini, stack, cara kontak |
| Pinned repositories (maks. 6) | Proyek unggulan |
| Tab Repositories | Semua proyek, termasuk proyek klien berlabel "Private" (NDA) |
| Halaman repo + README | Studi kasus proyek |
| About sidebar di repo | Ringkasan proyek, link demo/repo, topic, peran saya |
| Bar bahasa | Komposisi teknologi proyek |
| Contribution graph | Kontribusi GitHub asli |
| Commit history | Riwayat pengalaman kerja |
| Achievements (P2) | Sertifikasi dan penghargaan |
| Discussions (P1) | Blog / tulisan teknis |

## 6. Halaman, routing & spesifikasi fitur

Semua halaman di-prerender statis saat build, kecuali bagian data GitHub yang di-cache dan diperbarui berkala. Setiap tab adalah route sungguhan (bukan `?tab=`), agar bisa dibagikan dan diindeks.

| Route | Halaman | Prioritas | Rendering |
| --- | --- | --- | --- |
| `/` | Overview (profil) | P0 | Statis + data GitHub ter-cache |
| `/repositories` | Daftar proyek | P0 | Statis; filter di client |
| `/repositories/[slug]` | Detail proyek | P0 | `generateStaticParams` dari semua proyek |
| `/experience` | Riwayat kerja | P0 | Statis |
| `/blog`, `/blog/[slug]` | Tulisan | P1 | Statis |
| `/resume.pdf` | CV | P0 | File di `public/` |
| `/sitemap.xml`, `/robots.txt` | SEO | P0 | `app/sitemap.ts`, `app/robots.ts` |
| `*` | 404 | P0 | `app/not-found.tsx` |

### 6.1 Overview (`/`)

Sidebar kiri dan konten kanan, seperti halaman profil GitHub.

- **Sidebar:** avatar, nama, username (`@handle`), bio satu-dua kalimat, badge status (misalnya "Open to work" dengan emoji status seperti fitur status GitHub), tombol primary "Hire me" (ke `mailto:` atau form kontak) dan tombol default "Download CV". Meta dengan Octicons: perusahaan, lokasi, zona waktu lokal + jam saat ini, email, website, LinkedIn, X. Statistik GitHub: followers dan following.
- **README box:** judul kecil `username / README.md`, isi dari `content/profile/readme.mdx`.
- **Pinned:** judul "Pinned", grid 2 kolom (1 kolom di mobile) berisi maks. 6 `RepoCard` dari proyek `featured: true`, urut `pinnedOrder`. Kartu: ikon repo, nama (link), label visibility, deskripsi 2 baris, bahasa utama + titik warna, bintang (jika repo publik).
- **Contribution graph:** "N contributions in the last year", grid 53 × 7 sel, label bulan dan hari, legenda Less→More, tooltip "N contributions on 12 Nov". Pemilih tahun di kanan (P1).
- **Activity (P1):** ringkasan aktivitas terbaru, misalnya proyek yang terakhir diperbarui atau tulisan terbaru.

### 6.2 Repositories (`/repositories`)

- Bar kontrol: input "Find a project…", dropdown **Type** (All, AI/ML, Web, Tools, Open source, Client work), dropdown **Language**, dropdown **Sort** (Last updated, Name, Stars).
- State filter disinkronkan ke URL (`?q=&type=&lang=&sort=`), sehingga hasil filter bisa dibagikan.
- Setiap baris: nama (link), label visibility, deskripsi, topic tags, bahasa + titik warna, bintang dan fork (jika ada repo GitHub), "Updated 3 days ago" (format relatif, tooltip tanggal penuh). Kanan: tombol "★ Star" yang membuka repo GitHub di tab baru (jika publik).
- Status kosong: "No projects matched your search" + tombol hapus filter.
- Paginasi atau "load more" hanya jika proyek lebih dari 30.

### 6.3 Detail proyek (`/repositories/[slug]`)

- Header: ikon repo, breadcrumb `username / slug`, label visibility, tombol "Live demo" (primary) dan "View source" (default) jika ada.
- Tab lokal: **README** (default) dan **Gallery** (P1, untuk screenshot).
- Kiri: `MarkdownBody` dari MDX proyek. Template README yang disarankan: Problem → Solution → Architecture (diagram) → Tech stack → My role → Results (angka) → Lessons learned.
- Kanan (sidebar "About"): deskripsi, link demo, topic tags, peran, periode, statistik GitHub (stars, forks, last commit), lalu **Languages** dengan `LanguageBar` dan persentase.
- Bawah: navigasi proyek sebelumnya/berikutnya.
- Komponen MDX yang tersedia: `<Callout>`, `<Figure>`, `<Mermaid>` (P1), `<Metric>` (angka hasil), blok kode dengan tombol copy.

### 6.4 Experience (`/experience`)

- Bergaya halaman commit history: dikelompokkan per tahun dengan judul "Commits on 2025".
- Setiap entri: judul peran sebagai "commit message", nama perusahaan + tipe (full-time/contract/freelance), periode dan durasi, short hash 7 karakter (hash deterministik dari id entri, hanya hiasan), tombol expand untuk highlights dan tech tags.
- Pendidikan dan sertifikasi ditampilkan sebagai bagian terpisah di bawah, bergaya "Releases".

### 6.5 Blog (P1)

Daftar bergaya Discussions: judul, label kategori, tanggal, estimasi waktu baca. Detail memakai `MarkdownBody` dan daftar isi di kanan.

### 6.6 Global

- **Tema:** tombol di header dengan pilihan Light / Dark / System, tanpa kedipan saat load (FOUC).
- **Command palette (P1):** ⌘K / Ctrl+K atau klik kolom pencarian; berisi halaman, semua proyek, tautan sosial, aksi ganti tema, salin email.
- **404:** gaya GitHub (ilustrasi sederhana buatan sendiri + teks lucu orisinal) dengan tombol kembali ke Overview.
- **Shortcut keyboard:** `/` fokus ke pencarian, `g` lalu `r` ke Repositories, `g` lalu `e` ke Experience (P1).

## 7. Model data & konten

Semua konten tinggal di folder `content/` sebagai MDX dan YAML, divalidasi oleh skema Velite (Zod) saat build. Frontmatter yang salah harus menggagalkan build dengan pesan yang jelas.

```text
content/
  profile.yaml          # data sidebar profil
  profile/readme.mdx    # README "About me"
  projects/*.mdx        # satu file per proyek
  experience.yaml       # riwayat kerja, pendidikan, sertifikasi
  posts/*.mdx           # blog (P1)
```

**Skema (TypeScript, hasil yang diharapkan dari Velite)**

```ts
type Profile = {
  name: string;
  username: string;            // handle GitHub, juga dipakai di breadcrumb
  avatar: string;              // path lokal di /public atau URL GitHub
  bio: string;
  status?: { emoji: string; text: string; busy?: boolean };
  company?: string;
  location: string;
  timezone: string;            // contoh: "Asia/Makassar"
  email: string;
  website?: string;
  socials: { github: string; linkedin?: string; x?: string };
  resumeUrl: string;           // "/resume.pdf"
  openToWork: boolean;
};

type Project = {
  slug: string;                // dari nama file
  title: string;
  description: string;         // maks. 160 karakter
  category: "ai-ml" | "web" | "tools" | "open-source" | "client";
  visibility: "public" | "private";   // private = proyek NDA, tanpa link source
  status: "active" | "archived";
  featured: boolean;
  pinnedOrder?: number;        // 1–6
  topics: string[];            // contoh: ["llm", "rag", "nextjs"]
  languages: Record<string, number>;  // { TypeScript: 62, Python: 38 }, total 100
  role?: string;
  repo?: string;               // "owner/name" untuk tarik stars/forks dari GitHub
  demoUrl?: string;
  cover?: string;              // gambar untuk OG dan kartu
  startDate: string;           // ISO "2025-03-01"
  updatedAt: string;           // ISO; ditimpa pushed_at GitHub jika ada repo
  body: MDX;                   // isi README
};

type Experience = {
  id: string;
  company: string;
  role: string;
  type: "full-time" | "contract" | "freelance" | "internship";
  location?: string;
  start: string;               // "2024-01"
  end?: string;                // kosong = sekarang
  summary: string;
  highlights: string[];
  tech: string[];
};
```

**Contoh frontmatter proyek** (`content/projects/rag-assistant.mdx`)

```yaml
---
title: RAG Assistant
description: Asisten dokumen internal berbasis LLM dengan retrieval hibrida dan evaluasi otomatis.
category: ai-ml
visibility: public
status: active
featured: true
pinnedOrder: 1
topics: [llm, rag, pgvector, nextjs]
languages: { TypeScript: 55, Python: 45 }
role: Lead engineer
repo: username/rag-assistant
demoUrl: https://rag-demo.example.com
startDate: 2025-06-01
updatedAt: 2025-11-10
---
```

**Warna bahasa:** simpan subset peta warna GitHub Linguist (MIT) di `lib/language-colors.ts` untuk bahasa yang dipakai (TypeScript, Python, Go, Rust, Jupyter Notebook, dan lain-lain). Bahasa tanpa warna memakai `--fg-muted`.

**Isi awal:** agent membuat 3 proyek contoh, 2 entri pengalaman, dan profil placeholder bertanda `TODO:` agar pemilik situs tahu bagian mana yang harus diganti.

## 8. Integrasi GitHub API

Data GitHub diambil hanya di server (`lib/github.ts`, diberi `import "server-only"`), di-cache 1 jam, dan selalu punya fallback statis. Situs tidak boleh error atau gagal build hanya karena GitHub API lambat, kena rate limit, atau token tidak ada.

| Data | Sumber | Dipakai di | Cache |
| --- | --- | --- | --- |
| Kalender kontribusi 1 tahun | GraphQL `user.contributionsCollection.contributionCalendar` | Contribution graph | `cacheLife("hours")` |
| Followers, following, jumlah repo publik | GraphQL `user` atau REST `GET /users/{username}` | Sidebar profil | `cacheLife("hours")` |
| Stars, forks, `pushed_at`, bahasa repo | GraphQL `repository(owner, name)` per proyek yang punya `repo` | Kartu dan detail proyek | `cacheLife("hours")` |

**Aturan implementasi**

1. Satu query GraphQL batch untuk semua data di atas (pakai alias per repo), agar hanya ada satu request per revalidasi.
2. Autentikasi dengan `GITHUB_TOKEN` (fine-grained personal access token, read-only, akses data publik saja). Token tidak boleh muncul di bundle client atau di log.
3. Fungsi data memakai `"use cache"` + `cacheLife("hours")` + `cacheTag("github")`. Opsional: route handler `/api/revalidate` yang dilindungi secret untuk memanggil `revalidateTag("github", "max")`.
4. Timeout 5 detik per request. Jika gagal (error jaringan, status ≠ 200, rate limit, token kosong), kembalikan data dari `content/github-snapshot.json` dan log peringatan di server.
5. Skrip `pnpm github:snapshot` mengambil data terbaru dan menulis ulang file snapshot; dijalankan manual atau terjadwal.
6. Validasi respons dengan Zod sebelum dipakai di UI.
7. Jika proyek punya `repo` publik, `updatedAt` dan bintang ditampilkan dari GitHub; jika tidak, dari frontmatter.

**Kontrak fungsi**

```ts
// lib/github.ts
export async function getContributionCalendar(): Promise<ContributionCalendar>;
export async function getProfileStats(): Promise<{ followers: number; following: number; publicRepos: number }>;
export async function getRepoStats(repos: string[]): Promise<Record<string, RepoStats>>;

type ContributionCalendar = {
  totalContributions: number;
  weeks: { days: { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }[] }[];
};
type RepoStats = { stars: number; forks: number; pushedAt: string; primaryLanguage?: string };
```

Batas rate GitHub untuk token terautentikasi adalah 5.000 request (REST) atau 5.000 poin (GraphQL) per jam; dengan cache 1 jam, situs ini memakai jauh di bawah itu.

## 9. Arsitektur & struktur folder

Arsitekturnya sederhana: konten dari file dan data GitHub ter-cache dirender oleh Server Components, lalu disajikan dari CDN Vercel. JavaScript di browser hanya untuk bagian interaktif kecil.

&#91;embedded content: arsitektur · alur data dari sumber ke browser\]

Garis putus-putus adalah jalur fallback: bila GitHub API gagal atau token tidak ada, `lib/github.ts` membaca snapshot JSON sehingga render tetap jalan.

**Aturan Server vs Client Component**

- Default semua komponen adalah Server Component.
- `"use client"` hanya untuk: tombol tema, filter/sort Repositories, tooltip contribution graph, command palette, tombol copy kode, menu mobile.
- Komponen client harus kecil dan berada di "daun" pohon komponen; data diteruskan lewat props dari server.

**Struktur folder**

```text
.
├─ app/
│  ├─ layout.tsx              # font, ThemeProvider, Header, Footer, Analytics
│  ├─ globals.css             # token warna + @theme Tailwind + .markdown-body
│  ├─ page.tsx                # Overview
│  ├─ repositories/
│  │  ├─ page.tsx
│  │  └─ [slug]/
│  │     ├─ page.tsx
│  │     └─ opengraph-image.tsx
│  ├─ experience/page.tsx
│  ├─ blog/                   # P1
│  ├─ not-found.tsx
│  ├─ opengraph-image.tsx     # OG default situs
│  ├─ sitemap.ts
│  └─ robots.ts
├─ components/
│  ├─ ui/                     # Button, Box, Label, Counter, TopicTag, Avatar, Tooltip
│  ├─ layout/                 # Header, UnderlineNav, Footer, ThemeToggle
│  ├─ profile/                # ProfileSidebar, ContributionGraph, PinnedGrid
│  ├─ repo/                   # RepoCard, RepoListItem, RepoFilters, LanguageBar, AboutSidebar
│  ├─ experience/             # CommitTimeline
│  └─ mdx/                    # MarkdownBody, Callout, Figure, Metric, CodeBlock
├─ content/                  # lihat bagian 7
├─ lib/
│  ├─ content.ts              # helper query koleksi Velite (getProjects, getProject, dll.)
│  ├─ github.ts               # server-only, lihat bagian 8
│  ├─ language-colors.ts
│  ├─ site.ts                 # konfigurasi situs (URL, nama, navigasi)
│  └─ utils.ts                # cn(), formatRelativeDate(), shortHash()
├─ public/                   # avatar, resume.pdf, gambar proyek, font lokal
├─ scripts/github-snapshot.ts
├─ tests/                    # unit (Vitest) + e2e (Playwright)
├─ velite.config.ts
├─ next.config.ts
├─ AGENTS.md
└─ PRD.md                    # dokumen ini
```

## 10. Kebutuhan non-fungsional

Target angka ada di bagian 1; bagian ini merinci cara mencapainya.

**Performa**

- JavaScript client di halaman Overview ≤ 100 KB (gzip) di luar framework.
- Gambar lewat `next/image` dengan `width`/`height` atau `fill` + `sizes`; avatar dan cover diberi `priority` hanya bila di atas lipatan.
- Font lewat `next/font` dengan `display: swap` dan subset Latin; maksimum 2 keluarga font.
- Tidak ada request GitHub dari browser; semua data sudah di HTML.

**SEO**

- Metadata API: `title` template `%s · Nama Anda`, `description`, canonical URL, Open Graph, Twitter card per halaman.
- OG image dinamis bergaya kartu repo GitHub (nama proyek, deskripsi, bahasa, avatar) via `opengraph-image.tsx`.
- JSON-LD `Person` di Overview dan `CreativeWork`/`SoftwareSourceCode` di detail proyek.
- `sitemap.ts` berisi semua route statis, proyek, dan post; `robots.ts` mengizinkan semua dan menunjuk sitemap.

**Aksesibilitas (WCAG 2.2 AA)**

- Kontras teks ≥ 4,5:1 di kedua tema; cek khusus `--fg-muted` di atas `--bg-subtle`.
- Semua elemen interaktif bisa dijangkau keyboard, dengan focus ring biru 2 px ala GitHub (`--accent-fg`).
- Contribution graph punya `aria-label` ringkasan dan tabel tersembunyi (`sr-only`) sebagai alternatif; tooltip juga muncul saat fokus keyboard.
- Satu `<h1>` per halaman, landmark `header`/`nav`/`main`/`footer`, link "Skip to content".
- Hormati `prefers-reduced-motion`.

**Keamanan**

- Header keamanan di `next.config.ts`: `Content-Security-Policy` (izinkan Vercel Analytics dan `avatars.githubusercontent.com`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal.
- Rahasia hanya di environment variables server; tidak ada variabel `NEXT_PUBLIC_` yang berisi token.
- Link eksternal memakai `rel="noopener noreferrer"`.

**Responsif & browser**

- Didesain mobile-first dari lebar 360 px sampai 1440 px+.
- Mendukung browser yang didukung Next.js 16: Chrome/Edge/Firefox 111+, Safari 16.4+.

## 11. Deployment ke Vercel

Deploy lewat integrasi Git Vercel: setiap push ke `main` menjadi production, setiap pull request mendapat preview deployment. Tidak perlu `vercel.json` kecuali ada kebutuhan khusus.

**Langkah**

1. Push repo ke GitHub, lalu import proyek di Vercel (framework preset: Next.js, otomatis terdeteksi).
2. Set Node.js version di Project Settings ke 22.x, dan tambahkan `"engines": { "node": ">=20.9" }` di `package.json`.
3. Build command default (`pnpm build`); pastikan Velite berjalan sebelum `next build` (misalnya `"build": "velite && next build"` atau lewat integrasi config Velite).
4. Isi environment variables di bawah untuk Production dan Preview.
5. Aktifkan Vercel Web Analytics dan Speed Insights di dashboard.
6. Hubungkan custom domain, paksa HTTPS, dan pilih satu versi kanonis (dengan atau tanpa `www`) dengan redirect untuk yang lain.
7. Opsional: Vercel Cron untuk memanggil `/api/revalidate` harian bila ingin data GitHub lebih segar tanpa menunggu kunjungan.

**Environment variables**

| Nama | Wajib | Contoh | Fungsi |
| --- | --- | --- | --- |
| `GITHUB_TOKEN` | Ya (tanpa ini pakai snapshot) | `github_pat_…` | Akses GitHub GraphQL |
| `GITHUB_USERNAME` | Ya | `username` | Username yang datanya ditarik |
| `NEXT_PUBLIC_SITE_URL` | Ya | `https://namaanda.dev` | Canonical URL, OG, sitemap |
| `REVALIDATE_SECRET` | Tidak | string acak 32 karakter | Proteksi `/api/revalidate` |
| `RESEND_API_KEY` | P1 | `re_…` | Kirim email form kontak |
| `CONTACT_TO_EMAIL` | P1 | `anda@email.com` | Tujuan email kontak |

Sediakan `.env.example` berisi semua nama di atas tanpa nilai rahasia; `.env*.local` wajib ada di `.gitignore`.

**CI (GitHub Actions)**: pada setiap pull request jalankan `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, dan `pnpm build`.

## 12. Fase implementasi untuk agent

Agent mengerjakan fase berurutan. Setiap fase diakhiri dengan `pnpm lint && pnpm typecheck && pnpm build` hijau, satu commit (atau PR) per fase, lalu berhenti dan melapor sebelum lanjut ke fase berikutnya.

1. **Fase 0 — Setup.** `create-next-app` (TypeScript, Tailwind, App Router, ESLint), pnpm, struktur folder bagian 9, `next.config.ts` (`cacheComponents: true`, `images.remotePatterns`), Prettier, Vitest, Playwright, `.env.example`, `AGENTS.md`, salin PRD ke `PRD.md`.
   - Selesai bila: halaman kosong ter-render di `pnpm dev` dan build lulus.
2. **Fase 1 — Sistem desain & layout.** Token warna di `globals.css`, `@theme` Tailwind, font, `next-themes`, komponen `ui/` dan `layout/`, `MarkdownBody`. Halaman `/dev/ui` (hanya di development) yang menampilkan semua komponen di kedua tema.
   - Selesai bila: semua komponen tampil benar di light dan dark, tanpa FOUC.
3. **Fase 2 — Content layer.** Velite config + skema bagian 7, helper `lib/content.ts`, konten contoh dengan penanda `TODO:`.
   - Selesai bila: frontmatter tidak valid menggagalkan build dengan pesan jelas.
4. **Fase 3 — Overview.** Sidebar profil, README, pinned grid, contribution graph memakai snapshot statis dulu.
5. **Fase 4 — Repositories & detail proyek.** Daftar dengan cari/filter/sort tersinkron URL, halaman detail dengan About sidebar, LanguageBar, komponen MDX, navigasi prev/next.
6. **Fase 5 — Experience & integrasi GitHub.** `CommitTimeline`; `lib/github.ts` dengan cache, Zod, timeout, fallback snapshot; skrip `github:snapshot`.
   - Selesai bila: mematikan `GITHUB_TOKEN` tetap menghasilkan situs utuh dari snapshot.
7. **Fase 6 — SEO, aksesibilitas, performa.** Metadata, OG image, JSON-LD, sitemap, robots, 404, header keamanan, audit Lighthouse dan axe, perbaikan sampai target bagian 1 tercapai.
8. **Fase 7 — Deploy.** CI GitHub Actions, import ke Vercel, env vars, analytics, uji di preview deployment, lalu production.
9. **Fase 8 — Fitur P1.** Command palette, blog, form kontak, shortcut keyboard, pemilih tahun contribution graph. Kerjakan satu fitur per PR.

## 13. Acceptance criteria (Definition of Done MVP)

MVP dianggap selesai bila semua butir di bawah terpenuhi di production URL.

**Fungsional**

- [ ] `/`, `/repositories`, `/repositories/[slug]`, `/experience`, dan 404 ter-render tanpa error di console.
- [ ] Menambah file `.mdx` baru di `content/projects/` memunculkan proyek di daftar, sitemap, dan halaman detail setelah deploy, tanpa ubah kode.
- [ ] Filter, pencarian, dan sort Repositories bekerja dan tersimpan di URL; tombol back browser mengembalikan state sebelumnya.
- [ ] Contribution graph menampilkan data GitHub asli bila token ada, dan snapshot bila tidak.
- [ ] Pilihan tema tersimpan antar kunjungan; tidak ada kedipan tema saat reload.
- [ ] Tombol "Download CV" mengunduh `/resume.pdf`.

**Kualitas**

- [ ] Lighthouse mobile di `/` dan satu halaman proyek: Performance ≥ 90, lainnya ≥ 95.
- [ ] axe DevTools: 0 pelanggaran serius/kritis di semua halaman, kedua tema.
- [ ] Seluruh situs bisa dinavigasi dengan keyboard saja.
- [ ] Tampilan benar di lebar 360, 768, 1012, dan 1440 px.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` lulus di CI.
- [ ] Playwright smoke test: setiap route utama memuat, judul benar, satu filter Repositories bekerja.

**Keamanan & SEO**

- [ ] `GITHUB_TOKEN` tidak muncul di bundle client (cek dengan mencari string di `.next/static`).
- [ ] Setiap halaman punya title, description, canonical, dan OG image yang valid (cek dengan validator OG).
- [ ] Header keamanan terpasang (cek di securityheaders.com).

## 14. Aturan kerja untuk agent opencode (`AGENTS.md`)

opencode membaca `AGENTS.md` di root repo sebagai instruksi proyek. Salin blok di bawah ke file itu. Jangan hapus blok yang ditulis otomatis oleh `next dev` (Next.js 16.3+), karena blok itu menunjuk ke dokumentasi Next.js sesuai versi.

```markdown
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
```

## 15. Pertanyaan terbuka & asumsi

Asumsi di bawah dipakai sampai pemilik situs memutuskan lain; agent harus menanyakan butir yang belum terjawab sebelum fase terkait.

| Pertanyaan | Asumsi default | Dibutuhkan sebelum |
| --- | --- | --- |
| Username GitHub dan nama domain? | Placeholder `username` dan `namaanda.dev` | Fase 5 dan 7 |
| Bahasa situs: Inggris, Indonesia, atau dwibahasa? | UI dan konten bahasa Inggris (audiens recruiter global) | Fase 1 |
| Perlu blog di MVP? | Tidak; blog di P1 | Fase 8 |
| Kontak lewat `mailto:` atau form? | `mailto:` di MVP | Fase 3 |
| Ada proyek klien di bawah NDA? | Ya, ditampilkan sebagai "Private" tanpa link source | Fase 2 |
| Foto avatar: foto asli atau avatar GitHub? | Avatar GitHub via URL | Fase 3 |
| CV PDF sudah tersedia? | Placeholder PDF sampai file asli diberikan | Fase 3 |
| Logo/inisial untuk header? | Monogram inisial dalam kotak bulat, warna `--fg-default` | Fase 1 |

## Sumber

- [Next.js 16 — rilis, breaking changes, versi minimum](https://nextjs.org/blog/next-16)
- [Next.js 16.3 — AGENTS.md versi lokal, glob import, caching](https://nextjs.org/blog/next-16-3)
- [Contoh starter Next.js 16 + Velite](https://github.com/brijr/mdx)
