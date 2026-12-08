interface StarRatingProps {
  rating: number;
}

const StarRating = ({ rating }: StarRatingProps) => (
  <span className="inline-flex items-center gap-1 text-sm">
    <span aria-hidden="true">★</span>
    <span>
      <span className="sr-only">Rated </span>
      {rating.toFixed(2)}
      <span className="sr-only"> out of 5</span>
    </span>
  </span>
);

export default StarRating;
