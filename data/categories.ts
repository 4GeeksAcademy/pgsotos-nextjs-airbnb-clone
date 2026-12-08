import type { Category } from "@/types/category";

export const ALL_CATEGORY_ID = "all";

export const categories: Category[] = [
  { id: ALL_CATEGORY_ID, label: "All", icon: "🏠" },
  { id: "beach", label: "Beach", icon: "🏖️" },
  { id: "mansions", label: "Mansions", icon: "🏰" },
  { id: "trending", label: "Trending", icon: "🔥" },
  { id: "cabins", label: "Cabins", icon: "🛖" },
  { id: "countryside", label: "Countryside", icon: "🌾" },
];
