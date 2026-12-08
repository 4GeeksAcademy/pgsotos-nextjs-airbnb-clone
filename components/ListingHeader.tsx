import StarRating from "@/components/StarRating";

interface ListingHeaderProps {
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
}

const ListingHeader = ({ title, location, rating, reviewCount }: ListingHeaderProps) => (
  <header className="py-4">
    <h1 className="text-2xl font-semibold">{title}</h1>
    <div className="mt-2 flex items-center gap-2 text-sm">
      <StarRating rating={rating} />
      <span aria-hidden="true">·</span>
      <span>{reviewCount} {reviewCount === 1 ? "review" : "reviews"}</span>
    </div>
    <p className="mt-1 text-sm text-zinc-500">{location}</p>
  </header>
);

export default ListingHeader;
