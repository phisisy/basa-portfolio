# Linux Desktop Portfolio Implementation Plan

**Goal:** Replace the scrolling portfolio with a GNOME/Ubuntu-style desktop (spec below).
**Architecture:** One pure window-manager reducer plus one pure terminal command parser (both tested
with a Node self-check), React shell components on top, and app components that read `src/data/*`.
**Tech Stack:** React 19, Vite 8, Tailwind 4, framer-motion, react-icons. No new dependencies.
**Spec:** `docs/superpowers/specs/2026-12-10-linux-desktop-portfolio-design.md`

## Global Constraints
- No new dependencies. Remove `lenis`.
- Content only from `src/data/*` and `src/config/social.ts`.
- Opening an app that's already open focuses it (never a duplicate).
- `/projects/:slug` opens Projects at that project.

## Review Focus
- Opening an already-open (or minimized) app restores and focuses it.
- A window dragged off-screen stays reachable (title bar clamped inside the viewport).
- An unknown `/projects/:slug` or a random path shows the 404 dialog, not a crash.
- Terminal: empty input, unknown command, `open` with a bad app name, `cat` of a missing file.
- Resizing across 768px switches between desktop and mobile without losing state errors.

### Task 1: Pure logic + self-check
- `src/os/windows.ts`: `type AppId`, `type Win = {id, x, y, z, minimized, maximized}`,
  `windowsReducer(state: Win[], action)` with `open | close | focus | minimize | toggleMax | move`.
- `src/os/terminal.ts`: `runCommand(input: string, ctx: TerminalContext): { lines: string[]; open?: AppId; clear?: boolean }`.
- `src/os/os.check.ts`: assert-based, run with `node src/os/os.check.ts`.

### Task 2: Shell
- `src/os/Window.tsx`, `src/os/Desktop.tsx` (top bar, dock, icons, overview, 404 dialog), `src/os/apps.tsx` (registry).

### Task 3: Apps
- `src/os/apps/{About,Projects,Skills,Experience,Certifications,Contact,Terminal}.tsx`.
  Projects reuses `ProjectCaseStudy`; Certifications reuses `Lightbox`.

### Task 4: Mobile, routing, cleanup
- `src/os/MobileLauncher.tsx`; `App.tsx` picks Desktop vs Launcher at 768px; SEO summary.
- Delete old sections/layout/pages/unused UI; dark Ubuntu theme in `globals.css`.

### Task 5: Verify
- `node src/os/os.check.ts`, `tsc --noEmit`, `pnpm build`, browser check at desktop and mobile sizes.
