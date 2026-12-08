export type SortOrder = "asc" | "desc";

export const SORT_OPTIONS: ReadonlyArray<{ value: SortOrder; label: string }> = [
  { value: "asc", label: "Ascending" },
  { value: "desc", label: "Descending" },
];

export const isSortOrder = (value: string): value is SortOrder =>
  SORT_OPTIONS.some((option) => option.value === value);
