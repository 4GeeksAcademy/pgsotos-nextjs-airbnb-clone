import CategoryButton from "@/components/CategoryButton";
import type { Category } from "@/types/category";

interface CategoryFilterBarProps {
  categories: Category[];
  active: string;
  onSelect: (id: string) => void;
}

const CategoryFilterBar = ({ categories, active, onSelect }: CategoryFilterBarProps) => (
  <div role="group" aria-label="Categories" className="mx-auto w-full max-w-7xl">
    <ul className="flex gap-3 overflow-x-auto px-4 py-4 [scrollbar-width:none] md:px-6">
      {categories.map((category) => (
        <li key={category.id} className="shrink-0">
          <CategoryButton
            category={category}
            isActive={category.id === active}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ul>
  </div>
);

export default CategoryFilterBar;
