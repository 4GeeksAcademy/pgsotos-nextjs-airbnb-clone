# Context: Airbnb UI clone

Mini-brief for a mobile-first frontend clone of three Airbnb views, built with Next.js 16, TypeScript, Tailwind CSS and the App Router. The goal is to validate a component architecture before a design system exists. There is no backend: data is local and loading is simulated.

## Pages

### Home (`/`)
The entry point. It shows a top navbar, a horizontal row of category filters and a grid of listing cards.
Typing in the search field narrows the visible cards in real time. Choosing a category highlights it. Data appears after a short simulated load, with a loading indicator in the meantime.

### Catalog (`/catalog`)
Search results. It shows a results header (number of results and a price sort control), the list of listing cards and a map area.
The map area sits to the right of the list on desktop and below it on mobile. It is a styled placeholder reading "Mapa".

### Room detail (`/rooms/[id]`)
One listing in depth. It shows a photo gallery with previous/next controls, the listing header (title, stars, review count, location), a host info row, an amenities grid and a booking card with price per night, a guest counter and a call to action.
Data for the room `id` in the URL loads after a simulated delay, with a loading state.

## Main components per view

### Shared
- `ListingCard`: photo placeholder, title, price per night and star rating. Used by Home and Catalog.
- `Navbar`: logo, search field and user menu icons.
- `StarRating`: star display for a rating value.

### Home
- `SearchField`: controlled input that filters the cards.
- `CategoryFilterBar` and `CategoryButton`: icon + label, with an active state.
- `ListingGrid`: one column on mobile, several from 768px.
- `LoadingIndicator`: shown while data is not available.

### Catalog
- `ResultsHeader`: result count and `SortControl` (price ascending/descending).
- `ListingList`: reuses `ListingCard`.
- `MapPlaceholder`: grey box with the text "Mapa".

### Room detail
- `PhotoGallery`: current photo index with Previous/Next buttons.
- `ListingHeader`: title, `StarRating`, review count, location.
- `HostInfo`: avatar placeholder, host name, years hosting.
- `AmenitiesGrid` and `AmenityItem`: icon + label pairs.
- `BookingCard`: price per night, `GuestCounter` (min/max range) and CTA button.
- `BackLink`: returns to the Catalog.

## User

A traveller, usually on a phone, planning a holiday stay. They want to browse places that match a vibe (beach, mansions, trending), narrow them by name, compare prices, and open one listing to check photos, amenities, the host and the nightly price before deciding whether to book.

## Component specs from screenshots

Method: three screenshots of airbnb.com at a 375px viewport (iPhone 13 emulation, headless Chromium, 2026-12-07) were given to a vision-capable AI agent. Prompt used for each: "Identify every component in this screenshot: its name, its props and its layout relation inside the page." The output was reviewed and trimmed to the brief (one responsibility per component, Tailwind only, no component library). The screenshots are not committed because they contain third-party photos.

### Home (`/`) — observed at 375px
Layout, top to bottom: search bar, horizontally scrolling category pills, section titles each followed by a horizontally scrolling row of cards, fixed bottom tab bar (Explore, Wishlists, Log in).

| Component | Props | Layout relation |
|---|---|---|
| `Navbar` | `query: string`, `onQueryChange: (q: string) => void` | Top of page; full-width pill with magnifier icon and placeholder "Start your search" |
| `CategoryFilterBar` | `categories: Category[]`, `active: string`, `onSelect: (id: string) => void` | Below navbar; horizontal scroll, no wrap |
| `CategoryButton` | `category: Category`, `isActive: boolean`, `onSelect` | Pill with icon left of label; active state has a stronger border and shadow |
| `ListingGrid` | `listings: Listing[]` | Below filters; 1 column at 375px, more from 768px (Airbnb itself uses horizontal rows) |
| `ListingCard` | `listing: Listing` | Image on top (rounded, 4:3), then title, price and star rating stacked; heart button over the image |
| `StarRating` | `rating: number` | Inline, star glyph followed by the number |
| `LoadingIndicator` | `label?: string` | Replaces the grid while loading |
| `BottomTabBar` | none (links) | Fixed to the bottom on mobile; optional, not in the checklist |

### Catalog (`/catalog`) — observed at 375px
Layout, top to bottom: back arrow with a summary pill ("Homes in Cancun") and a filters icon, filter chips, map, then a results sheet with a price notice and large cards (image carousel dots, heart, details). On mobile the map comes first; the brief asks for it below the cards, which wins.

| Component | Props | Layout relation |
|---|---|---|
| `ResultsHeader` | `count: number`, `sort: SortOrder`, `onSortChange: (o: SortOrder) => void` | Top of the list area; count on the left, sort control on the right |
| `SortControl` | `value: "asc" \| "desc"`, `onChange` | Inside the header; price ascending/descending |
| `ListingList` | `listings: Listing[]` | Single column of the same `ListingCard` used on Home |
| `ListingCard` | `listing: Listing` | Reused as is |
| `MapPlaceholder` | none | Grey box with the text "Mapa"; right of the list from 768px, below it on mobile |

### Room detail (`/rooms/[id]`) — observed at 375px
Layout, top to bottom: full-bleed photo with back, share and heart buttons and a "1 / 22" counter; title; type and capacity line; rating / award / review count row; location note; host row ("Hosted by ... 11 years hosting"); description; amenities ("What this place offers"); fixed bottom bar with price and a "Check availability" button.

| Component | Props | Layout relation |
|---|---|---|
| `BackLink` | `href: string`, `label: string` | Over the top-left of the gallery; goes to `/catalog` |
| `PhotoGallery` | `photos: string[]` | Full width at the top; index state, Previous / Next buttons, "n / total" counter |
| `ListingHeader` | `title`, `location`, `rating`, `reviewCount` | Below the gallery; centred title, rating and reviews on one row |
| `HostInfo` | `host: Host` | Row with avatar placeholder left, name and years hosting right |
| `AmenitiesGrid` | `amenities: Amenity[]` | Section with a title; 2 columns at 375px |
| `AmenityItem` | `amenity: Amenity` | Icon left of label |
| `BookingCard` | `pricePerNight: number`, `minGuests: number`, `maxGuests: number` | Fixed bottom bar on mobile; sticky card at the right from 768px |
| `GuestCounter` | `value`, `min`, `max`, `onChange` | Inside the booking card; minus and plus buttons, disabled at the limits |
| `LoadingIndicator` | none | Shown until the simulated fetch ends |

## Implemented as (deviations from the specs above)

The tables above are the specs derived from the screenshots. The code differs in these places, on purpose:

- **Where effects live:** the simulated loading uses `useEffect` + `setTimeout` inside `hooks/useListings.ts` (called by `HomeView` and `CatalogView`) and `hooks/useRoom.ts` (called by `RoomView`). The pages stay server components that render these client views.
- **Navbar:** besides the logo, search field and user menu, it has a "Catalog" link so `/catalog` is reachable from Home. The search field also filters the Catalog results.
- **`BottomTabBar`:** not implemented (optional, not in the checklist).
- **`BackLink`:** sits above the gallery, not over its top-left corner.
- **`PhotoGallery`:** takes an extra `title` prop. Photos are labelled gradient placeholders, not images.
- **`LoadingIndicator`:** takes an optional `label` in every view.
- **`ListingGrid` / `ListingList`:** both render the shared `ListingCollection` with their own grid classes.
- **Catalog map position:** below the cards on mobile (as the brief asks), not above them as on Airbnb.
- **Inert controls:** the user menu buttons, the language button and "Check availability" have no action, because the assignment does not define one.
- **Unknown room id:** `/rooms/999` renders a "Room not found" view with a link back to the Catalog (HTTP 200), instead of a server `notFound()`.
- **Language:** the UI is in English except the "Mapa" placeholder text the brief asks for (marked `lang="es"`).
