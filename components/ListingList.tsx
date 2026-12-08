import ListingCollection from "@/components/ListingCollection";
import type { Listing } from "@/types/listing";

interface ListingListProps {
  listings: Listing[];
}

const ListingList = ({ listings }: ListingListProps) => (
  <ListingCollection
    listings={listings}
    className="grid grid-cols-1 gap-y-8 lg:grid-cols-2 lg:gap-x-6"
  />
);

export default ListingList;
