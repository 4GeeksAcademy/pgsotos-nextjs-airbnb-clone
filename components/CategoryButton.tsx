"use client";

import type { Category } from "@/types/category";

interface CategoryButtonProps {
  category: Category;
  isActive: boolean;
  onSelect: (id: string) => void;
}

const CategoryButton = ({ category, isActive, onSelect }: CategoryButtonProps) => (
  <button
    type="button"
    aria-pressed={isActive}
    onClick={() => onSelect(category.id)}
    className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 ${
      isActive
        ? "border-zinc-900 bg-zinc-900 font-semibold text-white shadow-md"
        : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500"
    }`}
  >
    <span aria-hidden="true">{category.icon}</span>
    {category.label}
  </button>
);

export default CategoryButton;
