# PRD — Neil Kent Portfolio (NK-ARC)

## Original problem statement
Build a futuristic personal portfolio for **Neil Kent**, a Computer Engineering student at UT Dallas. Showcase my work in software engineering, AWS, WebXR, and digital systems. The site should feel fast and electric, with red lightning, high-speed light trails, and circuit-board animations on a black background. (Full brief: colors #000/#FF233D/#F5F5F7/#A1A1AA; Orbitron/Inter/Kode Mono; Hero with NK monogram + converging arcs intro, 3D chip, nav dock, scroll-progress ring, skip/replay intro; Bento projects HydroTwin, AWS Course Chatbot, Student Marketplace, ALU; About; Résumé w/ scan-line + PDF; Gallery w/ keyboard lightbox; terminal Contact w/ Instagram @neil.dabomb; React + Tailwind + Framer Motion; GitHub Pages deployable; reduced motion, pause offscreen effects.)

## User choices
- Assets: user will upload (not received yet) → placeholders used
- Links: only Instagram https://www.instagram.com/neil.dabomb/
- 3D: built-in code-rendered circuit core (no Spline)
- Résumé: placeholder entries

## Architecture
Frontend-only React (CRA/craco) + Tailwind + Framer Motion + Lenis. Static data in `src/data/portfolio.js`. Self-hosted fonts via @fontsource. Assets in `public/assets`, résumé at `public/resume.pdf` (placeholder). No backend used.

## Implemented (2026-12-09)
- Intro: NK monogram, SVG lightning arcs converge, pulse ring + scan line; Skip (button/Esc), Replay (dock); auto-skipped for reduced motion
- Hero: masked line-by-line name reveal, canvas light trails (paused offscreen/hidden tab), interactive 3D circuit core (pointer tilt, layered depth, pulses), scroll parallax
- Nav dock with active-section indicator, scroll-progress ring; skip-to-content link
- Editorial marquee; Bento projects with self-drawing chamfered red trace borders, spotlight hover, video hover-play + play/pause button support
- About with drawing circuit paths; Résumé scan-line reveal + PDF download; Gallery with stagger + Radix lightbox (arrows/Esc); Terminal contact with pulse
- NK SVG logo + favicon

## Backlog
- 2026-12-10: Real portrait, 4 gallery photos, résumé PDF + parsed entries, email kentn360@gmail.com added; projects now HydroTwin + Signal Desk (chatbot/marketplace/ALU removed); WebXR removed from hero subtitle
- P0: Replace placeholders (HydroTwin/Signal Desk screenshots, LinkedIn, GitHub, project links, Signal Desk stack)
- P1: GitHub Pages deploy config (homepage field + gh-pages script)
- P2: Project detail pages / case studies
