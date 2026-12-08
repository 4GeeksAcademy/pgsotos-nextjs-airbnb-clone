import Link from "next/link";
import StarRating from "@/components/StarRating";
import type { Listing } from "@/types/listing";

interface ListingCardProps {
  listing: Listing;
}

const ListingCard = ({ listing }: ListingCardProps) => (
  <Link
    href={`/rooms/${listing.id}`}
    className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
  >
    <div
      role="img"
      aria-label={`Photo placeholder for ${listing.title}`}
      className="aspect-4/3 w-full rounded-2xl bg-linear-to-br from-zinc-200 to-zinc-300 transition-opacity group-hover:opacity-90"
    />
    <div className="mt-3 flex items-start justify-between gap-2">
      <h3 className="font-semibold">{listing.title}</h3>
      <StarRating rating={listing.rating} />
    </div>
    <p className="text-sm text-zinc-500">{listing.location}</p>
    <p className="mt-1 text-sm">
      <span className="font-semibold">${listing.pricePerNight}</span> night
    </p>
  </Link>
);

export default ListingCard;
