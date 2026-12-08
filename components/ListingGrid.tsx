import ListingCollection from "@/components/ListingCollection";
import type { Listing } from "@/types/listing";

interface ListingGridProps {
  listings: Listing[];
}

const ListingGrid = ({ listings }: ListingGridProps) => (
  <ListingCollection
    listings={listings}
    className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  />
);

export default ListingGrid;
