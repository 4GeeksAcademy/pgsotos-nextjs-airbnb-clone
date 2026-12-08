"use client";

interface SearchFieldProps {
  query: string;
  onQueryChange: (query: string) => void;
}

const SearchField = ({ query, onQueryChange }: SearchFieldProps) => (
  <div className="flex h-12 w-full items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 text-zinc-900 shadow-sm focus-within:outline-2 focus-within:outline-rose-600">
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 fill-none stroke-current stroke-2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
    <label htmlFor="search-listings" className="sr-only">
      Search places by name or location
    </label>
    <input
      id="search-listings"
      type="search"
      value={query}
      onChange={(event) => onQueryChange(event.target.value)}
      placeholder="Start your search"
      className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500"
    />
  </div>
);

export default SearchField;
