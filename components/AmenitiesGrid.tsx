import AmenityItem from "@/components/AmenityItem";
import type { Amenity } from "@/types/room";

interface AmenitiesGridProps {
  amenities: Amenity[];
}

const AmenitiesGrid = ({ amenities }: AmenitiesGridProps) => (
  <section aria-labelledby="amenities-title" className="py-6">
    <h2 id="amenities-title" className="mb-4 text-xl font-semibold">
      What this place offers
    </h2>
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      {amenities.map((amenity) => (
        <AmenityItem key={amenity.id} amenity={amenity} />
      ))}
    </ul>
  </section>
);

export default AmenitiesGrid;
