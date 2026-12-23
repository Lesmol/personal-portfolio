# 🌐 Personal Portfolio

This repository contains the source code for my personal portfolio website. Built with the latest web technologies, it serves as a central hub for my professional experience, blog posts, and project showcases.

## 🚀 Features

- **Cutting-Edge Framework**: Powered by **Next.js 16** (App Router) and **React 19**, utilizing the latest server component patterns.
- **Fast Development**: Optimized for speed using **Turbopack** (`next dev --turbopack`).
- **Styling Engine**: Styled with **Tailwind CSS v4** for a modern, utility-first design system.
- **Animations**: Navbar transitions powered by **Framer Motion**.
- **Seasonal Themes**: The site changes its look for Women's Day, Christmas, New Year and Valentine's Day. The theme is picked from the date in South African time, before first paint (`src/lib/seasonalTheme.ts`).
- **Content Management**:
  - **Blogs**: Post metadata lives in `src/data/blogs.ts`; posts are statically generated.
  - **Projects**: structured data showcases for GitHub repositories and technical deep dives.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16.5](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4.3](https://tailwindcss.com/) & PostCSS
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Linting & Formatting**: ESLint (Next.js config) & Prettier
- **Monitoring**: Vercel Analytics & Speed Insights

## 🏁 Getting Started

You'll need [Node.js](https://nodejs.org/) 20.9 or later.

```bash
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

| Command          | What it does                      |
| ---------------- | --------------------------------- |
| `npm run dev`    | Start the development server      |
| `npm run build`  | Create a production build         |
| `npm run start`  | Serve the production build        |
| `npm run lint`   | Run ESLint and check formatting   |
| `npm run format` | Format the codebase with Prettier |

## 📂 Repository Structure

The project follows a modern Next.js App Router structure:

- **`src/app`**: Application routes (Home and Blog) and layouts.
- **`src/components`**: Reusable UI components (Navbar, Footer, Project Cards, Post Rows).
- **`src/data`**: TypeScript data files (`blogs.ts`, `projects.ts`, `career.ts`) acting as a lightweight CMS for the site's content.
- **`src/lib`**: Small helpers (seasonal theme picker, date formatting, site URL).
- **`public`**: Static assets, such as blog images and standalone deep-dive pages.

## 🚀 Deployment

The application is optimized for deployment on the [Vercel Platform](https://vercel.com/).

- [Portfolio Website](https://www.lvmolemi.com/)
- [GitHub Profile](https://github.com/Lesmol)

## 🔨 Tools Used

[![My Skills](https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,css,html&perline=6)](https://skillicons.dev)
