"use client";

import type { SortOrder } from "@/types/sort";

interface SortControlProps {
  value: SortOrder;
  onChange: (order: SortOrder) => void;
}

const SortControl = ({ value, onChange }: SortControlProps) => (
  <div className="flex items-center gap-2 text-sm">
    <label htmlFor="sort-price" className="text-zinc-600">
      Sort by price
    </label>
    <select
      id="sort-price"
      value={value}
      onChange={(event) => onChange(event.target.value as SortOrder)}
      className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
    >
      <option value="asc">Ascending</option>
      <option value="desc">Descending</option>
    </select>
  </div>
);

export default SortControl;
