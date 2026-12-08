"use client";

import { useState } from "react";
import ListingList from "@/components/ListingList";
import LoadingIndicator from "@/components/LoadingIndicator";
import MapPlaceholder from "@/components/MapPlaceholder";
import Navbar from "@/components/Navbar";
import ResultsHeader from "@/components/ResultsHeader";
import { useListings } from "@/hooks/useListings";
import type { SortOrder } from "@/types/sort";

const CatalogView = () => {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOrder>("asc");
  const { listings, loading } = useListings();

  const normalizedQuery = query.trim().toLowerCase();
  const sortedListings = listings
    .filter((listing) =>
      `${listing.title} ${listing.location}`.toLowerCase().includes(normalizedQuery),
    )
    .sort((a, b) =>
      sort === "asc" ? a.pricePerNight - b.pricePerNight : b.pricePerNight - a.pricePerNight,
    );

  return (
    <>
      <Navbar query={query} onQueryChange={setQuery} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pb-12 md:px-6">
        <h1 className="sr-only">Places to stay</h1>
        {loading ? (
          <LoadingIndicator />
        ) : (
          <>
            <ResultsHeader count={sortedListings.length} sort={sort} onSortChange={setSort} />
            <div className="flex flex-col gap-8 md:flex-row md:items-start">
              <div className="md:w-3/5">
                <ListingList listings={sortedListings} />
              </div>
              <div className="md:w-2/5">
                <MapPlaceholder />
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
};

export default CatalogView;
