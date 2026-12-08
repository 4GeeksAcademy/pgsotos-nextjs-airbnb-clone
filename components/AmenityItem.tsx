import type { Amenity } from "@/types/room";

interface AmenityItemProps {
  amenity: Amenity;
}

const AmenityItem = ({ amenity }: AmenityItemProps) => (
  <li className="flex items-center gap-3">
    <span aria-hidden="true" className="text-xl">
      {amenity.icon}
    </span>
    <span>{amenity.label}</span>
  </li>
);

export default AmenityItem;
