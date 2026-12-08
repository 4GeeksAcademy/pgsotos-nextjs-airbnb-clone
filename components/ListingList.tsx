import ListingCard from "@/components/ListingCard";
import type { Listing } from "@/types/listing";

interface ListingListProps {
  listings: Listing[];
}

const ListingList = ({ listings }: ListingListProps) => {
  if (listings.length === 0) {
    return (
      <p className="py-16 text-center text-zinc-500">
        No places match your search.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-y-8 lg:grid-cols-2 lg:gap-x-6">
      {listings.map((listing) => (
        <li key={listing.id}>
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
};

export default ListingList;
