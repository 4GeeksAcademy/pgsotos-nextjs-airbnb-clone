# Airbnb UI clone

Mobile-first clone of three Airbnb views, built with Next.js 16, React 19, TypeScript and Tailwind CSS (App Router). No component libraries.

| Route | View |
|---|---|
| `/` | Home: navbar, live search, category filter, listing grid |
| `/catalog` | Catalog: results header, price sort, listing list, map placeholder |
| `/rooms/[id]` | Room detail: gallery, header, host, amenities, booking card |

Data is local (`data/`) and loading is simulated with `setTimeout` in `hooks/useListings.ts` and `hooks/useRoom.ts`.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Structure

- `app/`: routes
- `components/`: one component per file
- `hooks/`: simulated data loading
- `data/`: mock listings, categories and rooms
- `types/`: shared TypeScript interfaces

`context.md` holds the brief, the component list per view and the specs derived from Airbnb screenshots. `plans/airbnb-ui-clone.md` is the stage board.
