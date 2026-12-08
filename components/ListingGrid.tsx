import ListingCard from "@/components/ListingCard";
import type { Listing } from "@/types/listing";

interface ListingGridProps {
  listings: Listing[];
}

const ListingGrid = ({ listings }: ListingGridProps) => {
  if (listings.length === 0) {
    return (
      <p className="py-16 text-center text-zinc-500">
        No places match your search.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {listings.map((listing) => (
        <li key={listing.id}>
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
};

export default ListingGrid;
