# TerraStay — Boutique Eco-Cabins & Slow Travel Retreats

**Vyonex Winter Cohort 2026 · Task `WC26-09` (Round 3)**  
A single-page hospitality website and interactive stay estimator for **TerraStay**, showcasing off-grid architectural cabins across **Wayanad**, **Coorg**, and **Kodaikanal** designed for remote workers and weekend slow-travel stays.

- **Live Deployed URL (Netlify):** https://terrastay-vyonex-wc26.netlify.app
- **Deploy Configuration:** [`netlify.toml`](./netlify.toml) (`command = "npm run build"`, `publish = "dist"`)

---

## Tech Stack

| Layer | Technology | Version / Details |
| :--- | :--- | :--- |
| **UI Library** | React & React DOM | `^19.3.1` |
| **Language** | TypeScript | `~7.0.2` (checked via `tsc -b`) |
| **Build & Bundler** | Vite + `@vitejs/plugin-react` | `^8.4.0` / `^6.3.0` |
| **Styling & Design Tokens** | Tailwind CSS + `@tailwindcss/vite` | `^4.3.5` (CSS `@theme` variables + custom keyframes) |
| **Icons** | Lucide React | `^1.89.0` |
| **Typography** | Google Fonts (`Newsreader`, `Outfit`) | `Newsreader` (500–600) & `Outfit` (400–600, `tabular-nums`) |
| **Browser & Web APIs** | HTML5, `IntersectionObserver`, `Intl.NumberFormat` | Scroll-reveal animations, native date input, INR formatting |
| **Code Quality & Hosting** | `oxlint`, Netlify CLI | `^1.94.0`, static `dist/` hosted on Netlify |

---

## Assigned Design System (Strict Adherence)

- **Headings / Display:** `Newsreader` (500–600)
- **Body / UI Text:** `Outfit` (400–500)
- **Numeric / Rates / Elevation Tags:** `Outfit` Medium (`font-variant-numeric: tabular-nums`)
- **Color Palette (Strict 4-Color System):**
  - **Primary Background (Warm Sand):** `#F4F1EA`
  - **Primary Text / Ink (Pine Charcoal):** `#243028`
  - **Primary Accent / CTA (Burnt Ochre):** `#B45309`
  - **Secondary / Surface (Oatmeal Stone):** `#E2DDD2`

---

## Implemented Requirements

- **Atmospheric Hero (`Hero.tsx`):** Regional outpost highlight cards (`Wayanad`, `Coorg`, `Kodaikanal`), seasonal availability banner (*Dec 2026 – Mar 2027*), Explore/Estimator CTAs, and gentle mist-drift photography.
- **Featured Cabins Showcase (`CabinShowcase.tsx`):** Four distinct properties (*Shola Ridge House*, *Cardamom Hollow Pavilion*, *Estate Canopy Loft*, *Streamline Timber Barn*) with architectural materials, elevation tags, nightly rates, wrapping amenity tags, a 4-region editorial filter bar below the intro paragraph, hover spec overlays, and a Cabin Notes modal.
- **Interactive Stay Cost & Availability Estimator (`StayEstimator.tsx` & `estimator.ts`):**
  - Cabin selector, Check-in date picker + computed Check-out date, synced `1–14` nights range slider & stepper, and guest count stepper.
  - Automatic guest-capacity clamping with inline notice when switching to smaller-capacity cabins.
  - Optional add-ons (*Bonfire Dinner*, *Guided Trek*, *Farm-to-Table Breakfast*), dynamic seasonal availability badge, and live itemized breakdown (`Base nights × rate + add-ons + 12% GST = Estimated Total`).
- **Slow-Travel Experience Highlights (`SlowTravelExperience.tsx`):** Alternating editorial chapters covering farm-to-table estate meals, high-speed Starlink Wi-Fi (`155–180 Mbps`), and guided/unguided forest trails.
- **Guest Stories, House Rules/FAQ & Inquiry Footer (`GuestStoriesAndFaq.tsx`, `StayInquiryFooter.tsx`):** Grounded guest notes, smooth CSS grid-row FAQ accordion, and a direct stay-inquiry form pre-synced with the estimator, featuring client-side validation and booking reference confirmation (`TS-2026-...`).
- **All-Device Responsiveness:** Tested at `375px` (Mobile with working hamburger drawer), `768px` (Tablet), and `1440px` (Desktop) with zero horizontal overflow and `prefers-reduced-motion` support.

---

## Project Structure

```text
terrastay/
├── index.html                  # Google Fonts (Newsreader + Outfit) & TerraStay favicon
├── netlify.toml                # Netlify build & publish configuration
├── package.json                # Dependencies and npm scripts
├── public/
│   ├── favicon.svg             # Custom #243028 / #B45309 / #F4F1EA cabin gable icon
│   └── images/                 # Locally bundled photography (zero external hotlink failures)
└── src/
    ├── App.tsx                 # Shared cabin, estimator, and inquiry state
    ├── index.css               # Tailwind v4 @theme tokens, tabular-nums, keyframes
    ├── data/terrastay.ts       # Cabins, add-ons, experiences, guest stories, FAQs
    ├── utils/estimator.ts      # Date helpers, availability rules, itemized GST math
    └── components/             # Navbar, Hero, CabinShowcase, StayEstimator, Reveal, etc.
```

---

## Getting Started

```bash
npm install
npm run dev       # Start local Vite dev server
npm run build     # Type-check (tsc -b) and build production bundle to dist/
npm run preview   # Preview production build locally
```

---

## AI Tools Used & Manual Refinements

1. **AI-Assisted Scaffolding & Domain Modeling:** Used Antigravity (Google Gemini) to generate the initial Vite + React + TypeScript layout, `src/data/terrastay.ts` cabin catalog, `src/utils/estimator.ts` pricing/date engine, and responsive verification across `375px`, `768px`, and `1440px`.
2. **Strict Palette & Asset Cleanup:** Audited every file and replaced an off-palette hover shade (`#92400E`) and default Vite purple SVG (`favicon.svg`) with a custom `#243028`/`#B45309`/`#F4F1EA` cabin mark, while removing unused template files (`src/assets/`, `src/App.css`, `public/icons.svg`).
3. **Photo Verification & Local Bundling:** Visually inspected all downloaded Wikimedia/Unsplash imagery and replaced off-theme photos (snow reflections and unrelated tabletop props) with cohesive misty forest and warm timber interiors bundled locally in `public/images/`.
4. **TypeScript & Estimator Edge-Case Fixes:** Fixed `verbatimModuleSyntax` (`TS1484`) type-import compilation errors and implemented automatic guest-capacity clamping with an inline notice when switching from 4-guest cabins to the 2-guest *Cardamom Hollow Pavilion*, synced directly into the inquiry form.
5. **Redesigned Region Filter Bar & Responsive Polish:** Moved the Featured Cabins region filters below the intro paragraph as a `2×2` / `4`-column editorial index bar with mouse-over reveal overlays, and fixed `768px` tablet navbar wrapping (`whitespace-nowrap`) and single-line footer cabin alignment.
