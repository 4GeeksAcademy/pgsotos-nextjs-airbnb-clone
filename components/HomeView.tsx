"use client";

import { useState } from "react";
import CategoryFilterBar from "@/components/CategoryFilterBar";
import ListingGrid from "@/components/ListingGrid";
import LoadingIndicator from "@/components/LoadingIndicator";
import Navbar from "@/components/Navbar";
import { ALL_CATEGORY_ID, categories } from "@/data/categories";
import { useListings } from "@/hooks/useListings";

const HomeView = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY_ID);
  const { listings, loading } = useListings();

  const normalizedQuery = query.trim().toLowerCase();
  const visibleListings = listings.filter(
    (listing) =>
      (activeCategory === ALL_CATEGORY_ID || listing.category === activeCategory) &&
      `${listing.title} ${listing.location}`.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <Navbar query={query} onQueryChange={setQuery} />
      <CategoryFilterBar
        categories={categories}
        active={activeCategory}
        onSelect={setActiveCategory}
      />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-12 md:px-6">
        <h1 className="sr-only">Find your next stay</h1>
        {loading ? <LoadingIndicator /> : <ListingGrid listings={visibleListings} />}
      </main>
    </>
  );
};

export default HomeView;
