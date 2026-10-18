# Kaustubh Narkhede — Portfolio

A vibrant, recruiter-focused developer portfolio built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS v4**.

## Features

- Sections: Home, About, Skills, Experience, Projects (with a featured case study), Education, Contact
- Statically generated case-study pages for every project (`/projects/[slug]`)
- Filterable project grid
- Light / dark theme that follows the system and remembers your choice, with no flash on load
- Contact section with one-tap email, phone and CV download
- Scroll-reveal animations that respect `prefers-reduced-motion`
- SEO: metadata, Open Graph, `sitemap.xml` and `robots.txt`
- Accessible: semantic HTML, skip link, keyboard-friendly navigation, ARIA labels
- No UI dependencies; icons are inline SVGs

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customizing

**All content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).** Edit it to update:

| Export          | What it controls                                                     |
| --------------- | -------------------------------------------------------------------- |
| `siteConfig`    | Name, role, tagline, location, email, site URL, resume, avatar, socials |
| `navItems`      | Navigation links (each `id` matches a section)                       |
| `stats`         | Numbers shown under the hero                                         |
| `about`         | About text, highlights, strengths and languages                     |
| `skillGroups`   | Skill categories (plus `marqueeSkills` for the scrolling strip)      |
| `experiences`   | Work history timeline                                                |
| `education`     | Education list                                                       |
| `projects`      | Project cards and their detail pages                                 |

Other things you may want to change:

- **Photo**: put an image in `public/` (e.g. `public/avatar.jpg`) and set `siteConfig.avatar = "/avatar.jpg"`.
- **Project images**: each project has an illustrated cover (`art`, drawn in `src/components/projects/project-art.tsx`). To use a real screenshot instead, put it in `public/` and set `image: "/projects/bank.png"` on the project.
- **Resume**: served from `public/Kaustubh_Narkhede_Resume.pdf`. Replace that file when your CV changes, or set `resumeUrl: undefined` to hide the buttons.
- **Colors**: edit the CSS variables at the top of [`src/app/globals.css`](src/app/globals.css) (`--accent`, `--pink` and `--orange` form the brand gradient).
- **Favicon / logo**: edit `src/app/icon.svg` (browser tab) and `src/app/apple-icon.png` (iOS home screen).

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, metadata, theme script
│   ├── page.tsx                # Home page (composes sections)
│   ├── projects/[slug]/        # Project detail pages
│   ├── not-found.tsx, sitemap.ts, robots.ts
│   └── globals.css             # Theme tokens & global styles
├── components/
│   ├── layout/                 # Navbar, Footer, ThemeToggle
│   ├── sections/               # Hero, About, Skills, Experience, Projects, Contact
│   ├── projects/               # ProjectCard, ProjectCover, ProjectGrid
│   └── ui/                     # Button, Badge, Section, Reveal, Icons, SocialLinks
├── data/portfolio.ts           # ← your content
└── lib/                        # Types & helpers
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Create a production build |
| `npm start`     | Serve the production build |
| `npm run lint`  | Lint the project         |

## Deploying

Deploy to [Vercel](https://vercel.com/new) or any Node.js host. Remember to set `siteConfig.url` to your domain.
