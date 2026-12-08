import ListingCard from "@/components/ListingCard";
import type { Listing } from "@/types/listing";

interface ListingCollectionProps {
  listings: Listing[];
  className: string;
}

const ListingCollection = ({ listings, className }: ListingCollectionProps) => {
  if (listings.length === 0) {
    return (
      <p className="py-16 text-center text-zinc-500">
        No places match your search.
      </p>
    );
  }

  return (
    <ul className={className}>
      {listings.map((listing) => (
        <li key={listing.id}>
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
};

export default ListingCollection;
