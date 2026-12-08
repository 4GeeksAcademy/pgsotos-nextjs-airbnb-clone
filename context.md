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

Added in stage 2, after each 375px screenshot is analysed.
