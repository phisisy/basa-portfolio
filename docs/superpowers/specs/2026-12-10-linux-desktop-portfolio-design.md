# Linux desktop portfolio — design

## Intent
Replace the current scrolling portfolio with a GNOME / Ubuntu-style desktop. Visitors
open sections as windows, which makes the site memorable the way OS-themed portfolios are.
The look and content are Bhill's own (Linux, not a copy of the Windows XP site that inspired it).

## Goals
- On desktop: a full-screen fake desktop with a top bar, a dock, desktop icons and draggable windows.
- Every section opens in one click from the dock, so a recruiter can reach the work fast.
- On phones: a full-screen app launcher; tapping an app opens it as a full-screen sheet.
- A working Terminal app as a bonus for visitors who like that.
- All content comes from the existing `src/data/*` and `src/config/social.ts`, with no second copy.

## Non-goals
- No real filesystem, no package manager, no games, no wallpaper picker.
- No backend: the contact form keeps the existing mailto hand-off.
- No new dependencies (framer-motion and react-icons are already installed).

## Anti-goals (failure even if it "works")
- The site is a Windows lookalike (bottom taskbar plus start menu).
- The work is hidden behind a terminal or several clicks.
- Search engines and screen readers get an empty page.

## Approaches considered
1. **GNOME / Ubuntu style**: top bar, dock, rounded windows. **Chosen by Bhill.**
2. KDE Plasma style: bottom taskbar and start menu. Rejected because it's too close to the XP site.
3. Terminal-first tiling desktop: rejected because recruiters won't type commands.

## Design

### Shell (desktop, ≥768px)
- **Top bar:** "Activities" on the left (opens an overview listing every app), the clock and date
  in the centre, and a status menu on the right (an "Available to build" dot, plus GitHub/Email links).
- **Dock (left side, Ubuntu-style):** About, Projects, Skills, Experience, Certifications,
  Contact, Terminal. Running apps show a dot.
- **Desktop icons:** a `Resume`-style shortcut set (About, Projects, Contact) and a "Welcome" sticky note
  telling visitors how to use the site.
- **Windows:** a title bar with minimize / maximize / close (GNOME-style buttons on the right),
  dragged by the title bar and kept on screen, with z-order on focus. Opening an app that's already open focuses it
  (no duplicates, which fixes the bug seen on the XP site). Minimized windows restore from the dock.
- **On first load** the About window opens automatically, so the first screen shows who Bhill is
  without a click.
- Dark Yaru-like theme: an aubergine/orange wallpaper gradient, dark grey windows and an orange accent.

### Apps (window contents, compact, written new for window size)
- **About:** profile photo, name, title, short bio (taken from the existing Hero/About copy) and social links.
- **Projects (a "Files" window):** a grid of project cards (thumbnail, title, summary, tags). Clicking a card
  shows the case-study detail inside the same window (with a back button), reusing the
  `ProjectCaseStudy` content where it fits.
- **Skills:** `TECH_CATEGORIES` shown as a categorised icon grid.
- **Experience:** taken from the existing Experience section content.
- **Certifications:** certificate list plus an image viewer (reusing `Lightbox`).
- **Contact:** the existing form logic (validation plus mailto) in a compact layout, with social links.
- **Terminal:** commands `help`, `whoami`, `ls`, `cat about.txt`, `projects`, `skills`,
  `open <app>`, `contact`, `clear`, with command history (↑/↓). Unknown commands print a hint.

### Mobile (<768px)
- Status bar plus a grid of app icons (the same apps). Tapping one opens it full-screen with a back
  button. Same app components, no dragging.

### Routing
- `/` shows the desktop. `/projects/:slug` shows the desktop with the Projects window open to that
  project (keeps shareable links). Any other path shows the desktop plus a small "404, file not found" dialog.
- Opening or closing a project updates the URL via the existing `navigate`.

### Accessibility and SEO
- Windows are `role="dialog"` with labels, and Esc closes the focused window. Dock buttons have
  labels. Everything is reachable by keyboard.
- `prefers-reduced-motion` turns off the window animations.
- A visually hidden summary (name, title, project names, contact) is always in the DOM, so the
  page isn't empty to crawlers or screen readers.

### What gets removed
- Old section components, Navbar, Footer, Cursor, Lenis smooth scroll, ProjectsPage and the old
  Home page. `lenis` is removed from package.json. Data files stay.

## Left to the builder
- Exact colours, spacing, icons (from react-icons) and animation timings.
- Default window sizes and positions (cascade from the top-left).
