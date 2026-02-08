# Specification

## Summary
**Goal:** Revamp the frontend UI to match the uploaded reference design with a dark navy theme, glassmorphism surfaces, and teal/green primary accents—without changing backend behavior.

**Planned changes:**
- Update global visual styling to match the reference: deep navy/blue app background, semi-transparent glass panels with subtle borders, teal/green primary CTA styling, and high-contrast typography while continuing to use existing shadcn/tailwind components.
- Redesign the Home page layout to mirror the reference structure:
  - Centered hero section using the existing hero background image with an overlay and primary CTA.
  - Feature cards section.
  - Desktop sidebar-style panel (stacked on mobile) previewing “Upcoming Events” and a short “Resources” list.
  - “Latest Cyber News & Trends” teaser with a button linking to `/news`.
  - “Ask Your Doubts” section embedding a compact doubt submission form using the existing doubts flow (prompt login when unauthenticated).
  - “Upcoming Events” teaser section linking to `/events`.
- Restyle the Navbar to match the reference: compact dark header with left branding (logo + text) and right-aligned nav links (Home, Writeups, Resources, Doubts, Events, News), preserving existing login/admin controls and mobile menu behavior.
- Restyle the Footer to match the reference: dark, three-column layout (description, quick links, contact/connect) with responsive stacking on mobile and working existing links.

**User-visible outcome:** The app presents a redesigned dark, modern UI matching the reference screenshot: a refreshed navbar/footer, a restructured Home page with hero + previews + teasers + doubt form, and consistent teal-accent CTAs across the site—while all existing routes and data behaviors remain unchanged.
