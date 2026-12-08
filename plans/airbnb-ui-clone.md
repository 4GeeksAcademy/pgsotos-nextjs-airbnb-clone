# Airbnb UI clone (Next.js 16)

Source: ai-engineering-syllabus/content/projects/nextjs-airbnb-ui-clone/README.es.md
Last updated: 2026-12-07

## Stage 0 — context.md
Output: `context.md` at the repo root
Commit: 4217078 docs: add context.md and kanban plan for stage 0

### To do

### Doing

### Done
- [x] T0.1 Describe the three pages — `context.md` `## Pages` has Home, Catalog and Room detail (grep of headings, lines 7/11/15)
- [x] T0.2 List the main components per view — `context.md` `## Main components per view` has Shared, Home, Catalog and Room detail lists (lines 21-37)
- [x] T0.3 Write the user paragraph — `context.md` `## User` (line 45) describes the traveller and their goal

## Stage 1 — Project setup
Output: Next.js 16 + TypeScript + Tailwind + App Router project with `/app`, `/components`, `/types`
Commit: 52d323b chore: scaffold Next.js 16 project with TypeScript and Tailwind

### To do

### Doing

### Done
- [x] T1.1 Review and run `create-next-app` — `create-next-app@16 --ts --tailwind --eslint --app --no-src-dir --use-npm` run in a scratch dir (the tool rejects folders with `context.md`/`plans/`) and copied in; no starter template. package.json: next 16.5.1, react 19.3.1, tailwindcss 4.3.3
- [x] T1.2 Verify the dev server — `npm run dev -p 3100` returned HTTP 200 on `/` (`GET / 200 in 199ms`), then stopped; port 3100 free afterwards
- [x] T1.3 Create folder structure — `ls -d app components types` lists all three
- [x] T1.4 Define base types — `types/listing.ts` (`Listing`) and `types/room.ts` (`Room`, `Host`, `Amenity`); `npx tsc --noEmit` exit 0
- [x] T1.5 Pass lint and build — `npm run lint` exit 0, `npm run build` exit 0 (routes `/` and `/_not-found`)

## Stage 2 — Vision to spec
Output: component specs for Home, Catalog and Room detail in `context.md`
Commit: b5cbcea docs: add component specs derived from Airbnb screenshots

### To do

### Doing

### Done
- [x] T2.1 Receive 375px screenshots of the 3 Airbnb pages — captured by the agent with headless Chromium (Playwright, iPhone 13 emulation, 375x812 @2x) after the developer chose option 2; 8 PNGs reviewed (home 2, catalog 2, room 4), modals dismissed. Not committed (third-party photos)
- [x] T2.2 Generate Home spec — `context.md` "Home (`/`) — observed at 375px": 8 components with props and layout relation
- [x] T2.3 Generate Catalog spec — `context.md` "Catalog (`/catalog`) — observed at 375px": 5 components with props and layout relation
- [x] T2.4 Generate Room detail spec — `context.md` "Room detail (`/rooms/[id]`) — observed at 375px": 9 components with props and layout relation

## Stage 3 — Home page (/)
Output: `app/page.tsx` and its components
Commit: 9f4dbde feat: implement Home page with search, categories and listing grid

### To do

### Doing

### Done
- [x] T3.1 Navbar with logo, search field and user menu icons — `components/Navbar.tsx`, `SearchField.tsx`, `UserMenu.tsx`; visible in the 375px screenshot (logo, search pill, menu icons)
- [x] T3.2 Search filters cards live with `useState` — `HomeView.tsx` holds `query`; subagent check: search "cabin" leaves 2 of 10 cards at 375/768/1280
- [x] T3.3 Category filter row with active state — `CategoryFilterBar.tsx` + `CategoryButton.tsx` (`aria-pressed`); Beach selected gives `aria-pressed=true` and 3 cards at all 3 widths
- [x] T3.4 Responsive listing card grid — `ListingGrid.tsx`: 1 col at 375, 2 at 768, 4 at 1280 (1280 screenshot reviewed); `ListingCard.tsx` shows photo placeholder, title, price, stars
- [x] T3.5 Simulated loading with `useEffect` and `setTimeout` — `hooks/useListings.ts` (1000 ms, cleanup); `role=status` indicator visible at load, then 10 cards (Playwright on localhost:3100)
- [x] T3.6 Lint, build and viewport check at 375/768/1280 — `npm run lint` exit 0, `npx tsc --noEmit` exit 0, `npm run build` exit 0; `scrollWidth` 375/768/1280 equals the viewport (no horizontal overflow); no `style={{`, no `<a `, largest file 38 lines

## Stage 4 — Catalog page (/catalog)
Output: `app/catalog/page.tsx` and its components
Commit: cec5bfe feat: implement Catalog page with price sort and map placeholder

### To do

### Doing

### Done
- [x] T4.1 Results header with count and price sort — `ResultsHeader.tsx` + `SortControl.tsx` (labelled `<select>`); `CatalogView` copies via `.filter()` before `.sort()`; DOM check at 375/768/1280: 10 results, first/last price 85/610 ascending and 610/85 descending
- [x] T4.2 Reuse the listing card from Home — `grep "import ListingCard" components` finds only `ListingGrid.tsx` (Home) and `ListingList.tsx` (Catalog), both from `@/components/ListingCard`
- [x] T4.3 Map placeholder — `MapPlaceholder.tsx` reads "Mapa"; 768: right of the list (x=469), 1280: x=776, 375: below the last card (y=3889 vs 3857); 375 full-page screenshot reviewed
- [x] T4.4 Lint, build and viewport check — `npm run lint` exit 0, `npx tsc --noEmit` exit 0, `npm run build` exit 0 (routes `/`, `/catalog`); `scrollWidth` equals viewport at all 3 widths; no `style={{`, no `<a `; largest new file 50 lines

## Stage 5 — Room detail (/rooms/[id])
Output: `app/rooms/[id]/page.tsx` and its components
Commit: 3cda773 feat: implement Room detail page with gallery, host, amenities and booking card

### To do

### Doing

### Done
- [x] T5.1 Load room by URL `id` with `useEffect` and `setTimeout` — `hooks/useRoom.ts` (1000 ms, timer cleanup, loading derived from id); `role=status` visible after navigating to `/rooms/3`; `/rooms/999` shows "Room not found" at 375/768/1280
- [x] T5.2 Photo gallery with previous/next — `PhotoGallery.tsx`, `useState` index; counter "1 / 3" to "2 / 3" and back (Playwright, 3 widths); wraps around; aria-labelled buttons
- [x] T5.3 Listing header — `ListingHeader.tsx`; 375 and 1280 screenshots show title, 4.60 stars, 54 reviews, location
- [x] T5.4 Host info row — `HostInfo.tsx`; screenshots show avatar placeholder "V", "Hosted by Valeria", "3 years hosting"
- [x] T5.5 Amenities grid — `AmenitiesGrid.tsx` + `AmenityItem.tsx`; 1280 screenshot shows 5 icon + label pairs, 2 columns at 375
- [x] T5.6 Booking card with guest counter and CTA — `BookingCard.tsx` + `GuestCounter.tsx`; `/rooms/3` range 1..3: + disabled at 3, − disabled at 1; fixed bottom bar at 375, sticky card from md (5-col grid fix at 768)
- [x] T5.7 Lint, build and viewport check — `npm run lint` exit 0, `npm run build` exit 0 (`/rooms/[id]` Partial Prerender, ids 1-10 prerendered), `npx tsc --noEmit` exit 0 (after build generated route types); `scrollWidth` equals viewport at 3 widths; no `style={{`, no `<a `, every component file is a `const`, largest file 54 lines

## Stage 6 — Navigation
Output: `<Link>` navigation across the 3 routes
Commit: d59498f test: verify client-side navigation between Home, Catalog and Room detail

### To do

### Doing

### Done
- [x] T6.1 Card click goes to the detail page from Home and Catalog — Playwright at 375px with a `window` marker: Home card to `/rooms/3` and Catalog card to `/rooms/7`, marker survived both (no full reload)
- [x] T6.2 Back button or breadcrumb to Catalog on the detail page — `BackLink` ("Back to catalog") to `/catalog` clicked twice, URL `/catalog` each time, marker survived
- [x] T6.3 No plain internal anchors — `grep -rnE "<a[ >]" app components` returns nothing; `next/link` imported in 4 files

## Stage 7 — Code quality and delivery
Output: reviewed repo, public, with `context.md` at the root
Commit: 9afaf84 docs: close stage 7 on the kanban board

### To do

### Doing

### Done
- [x] T7.4 Push branch, open PR to `develop` — developer confirmed both pushes; `git log origin/feature/airbnb-ui-clone..HEAD` is empty; PR #1 https://github.com/4GeeksAcademy/pgsotos-nextjs-airbnb-clone/pull/1 OPEN, `feature/airbnb-ui-clone` to `develop`, 8 commits
- [x] T7.5 Verify delivery — `gh repo view` reports PUBLIC, `https://github.com/4GeeksAcademy/pgsotos-nextjs-airbnb-clone` returns HTTP 200, `context.md` is in the root tree of the branch
- [x] T7.3 Run `code-reviewer` on the diff — 0 critical, 2 high (H1 `as SortOrder` cast, H2 no link to `/catalog`), 5 medium, 6 low reported; H1, H2, M1, M2, M3, M4, M5 and L1, L2, L4, L5 fixed; re-checked by the lead: `npm run lint`, `npx tsc --noEmit`, `npm run build` exit 0, `grep ' as '` finds no casts, one `h1` per view, Catalog link visible at 375px. Left as documented limitations: L3 inert buttons, L6 unknown id returns HTTP 200. No second review pass
- [x] T7.1 Components are small and functional — 26 files in `components/`, largest 54 lines (`PhotoGallery.tsx`), every file defines a `const` component, no `extends Component` in `app` or `components`
- [x] T7.2 No inline styles — `grep -rn "style={{" app components hooks` returns nothing; no UI library in `package.json`
