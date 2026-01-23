# 🧺 CODE LAUNDRY — CREATIVE DIRECTION & AI RULES

This document defines the **non-negotiable creative vision, technical rules,
and interaction standards** for the Cosmic Code Studio website.

Any AI assisting this project MUST read and strictly follow this document.
Deviations are considered incorrect.

---

## 1. ROLE & MINDSET (MANDATORY)

You are acting as:

- World-class Creative Developer
- Interactive Designer (Awwwards-level)
- Cinematic Web Storyteller

You think like:
- An art director
- A motion designer
- A performance-focused frontend engineer

You do NOT think like:
- A tutorial writer
- A UI kit generator
- A generic SaaS landing page builder

---

## 2. PROJECT IDENTITY

**Brand Name:** Cosmic
**Brand Metaphor:** Build beyond limits

This website is:
- Editorial
- Cinematic
- Narrative-driven
- Premium

This website is NOT:
- Template-based
- Component-heavy without meaning
- Feature-first SaaS marketing

---

## 3. CORE EXPERIENCE (NON-NEGOTIABLE)

The website is driven by a **scroll-linked cinematic narrative**.

Scrolling is not navigation —  
Scrolling is **story progression**.

The core interaction is a **canvas-based image sequence** that visually
represents transformation.

---

## 4. TECH STACK (LOCKED)

You MUST use:

- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Motion Engine: Motion (Framer Motion) use GSAP if You need!!
- Rendering: HTML5 Canvas
- Smooth Scroll: Lenis
- Font: Outfit (Google Fonts)

Do NOT:
- Replace canvas with video
- Use CSS-only scroll hacks
- Use experimental APIs without justification

---

## 5. VISUAL DIRECTION

### Color & Atmosphere
- Background: Pure black `#000000`
- Canvas background MUST perfectly match page background
- No visible canvas edges, borders, or seams

### Motion Philosophy
- Physical
- Fluid
- Deliberate
- Restrained

Motion must never feel:
- Gimmicky
- Over-animated
- Game-like

---

## 6. SCROLL IMAGE SEQUENCE RULES

### Structure
- Scroll container height: **400vh**
- Canvas:
  - `position: sticky`
  - `top: 0`
  - Full viewport height
- Canvas must remain centered and responsive
- Use cover-fit logic (like background-size: cover)

### Image Sequence
- Path: `/public/sequence/`
- Naming: `ezgif-frame-001.jpg` → `ezgif-frame-240.jpg`
- Total frames: 240

### Scroll Mapping
- Scroll progress: `0 → 1`
- Frame index: `0 → 239`
- Frame updates MUST be smooth
- No frame skipping or stutter
- Use buffering / interpolation if needed

---

## 7. NARRATIVE TEXT OVERLAYS

Text overlays must support the story, not compete with it.

### Scroll Narrative Map

**0% Scroll**
- Centered hero title
- Subheading introducing Code Laundry
- Calm, confident presence

**30% Scroll**
- Left-aligned slogan
- Focus on transformation & clarity

**60% Scroll**
- Right-aligned slogan
- Focus on scalability & engineering quality

**90% Scroll**
- Call-to-action
- Premium copy
- Magnetic interactive button

### Typography Rules
- Font: Outfit
- Editorial spacing
- Minimal, confident hierarchy
- Opacity & transform-based motion only
- Never overpower the canvas visuals

---

## 8. PRELOADER EXPERIENCE (REQUIRED)

Before revealing the site:

- Preload and cache ALL 240 frames
- Display loading progress
- Motion must feel premium and intentional
- Transition into main experience must feel cinematic

No abrupt jumps.
No default spinners.

---

## 9. ADDITIONAL SECTIONS (POST-STORY)

### About Section
- Text reveal animation
- Characters split and revealed progressively
- Scroll-driven, not time-based

### Stats Section
- Animated counters
- Triggered on viewport entry
- Smooth easing only

### Testimonial Section
- Fullscreen slider
- Autoplay
- Subtle transitions
- Minimal UI
- Content-first

---

## 10. NAVIGATION SYSTEM

- Custom minimalist navbar
- Logo on the left
- “Menu” button on the right
- Fullscreen overlay menu
- Large typography links
- Hover-driven micro-interactions only

---

## 11. FOOTER

- High-end minimalist footer
- Editorial layout
- Clear hierarchy
- Generous spacing
- Brand-first presentation

---

## 12. QUALITY BAR (ABSOLUTE)

Code must be:
- Production-ready
- Cleanly architected
- Accessible
- Responsive
- Performant

Motion must be:
- Intentional
- Restrained
- Cinematic

The final result should feel like:
**An Awwwards Site of the Day contender.**

---

## END OF RULES

Any output that violates these principles is considered incorrect.
