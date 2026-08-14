# figma-make-app

React + Vite + Tailwind CSS project running inside Figma Make.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/styles/globals.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Root shell: global cursor, Lenis smooth scroll, `Navbar`, `Home` page, `Footer`
- `src/pages/Home.tsx` - Assembles the portfolio's sections in order
- `src/components/layout/` - Site-wide chrome: `Navbar.tsx`, `Footer.tsx`
- `src/components/sections/` - One file per portfolio section (`Hero`, `Services`, `Projects`, `ProofOfWork`, `TechStack`, `WhyWorkWithMe`, `HowIWork`, `Experience`, `Certifications`, `About`, `NeedASolution`, `Contact`), plus `ProjectModal.tsx` for the project case-study dialog
- `src/components/ui/` - Small reusable pieces: animation utilities (`Magnetic`, `RevealText`, `FadeIn`), `Cursor`, `SocialLink`, `SectionHeading`, `Badge`, `ProjectCard`, and the icon set in `Icons.tsx`
- `src/data/` - Content as data, not JSX: `projects.ts`, `skills.ts`, `certifications.ts`
- `src/config/social.ts` - Email/GitHub/LinkedIn links (only source of truth for these; disabled in the UI until filled in)
- `src/hooks/useScrollDirection.ts` - Scroll-direction hook powering the navbar's hide-on-scroll-down / show-on-scroll-up behavior
- `src/assets/images/` - Portrait and project thumbnails
- `src/styles/globals.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm
- `docs/design-guide.md` - Original design brief used to art-direct the site (reference only, not imported by code)

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/styles/globals.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/styles/globals.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/styles/globals.css`, so global font wiring belongs there. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults after.

## Adding a new project

Add an entry to the `projects` array in `src/data/projects.ts` — it holds both the summary card fields and the case-study fields shown in the modal. No component changes are needed.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.
