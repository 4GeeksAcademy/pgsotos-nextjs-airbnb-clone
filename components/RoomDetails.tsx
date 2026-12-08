import AmenitiesGrid from "@/components/AmenitiesGrid";
import BookingCard from "@/components/BookingCard";
import HostInfo from "@/components/HostInfo";
import ListingHeader from "@/components/ListingHeader";
import PhotoGallery from "@/components/PhotoGallery";
import type { Room } from "@/types/room";

interface RoomDetailsProps {
  room: Room;
}

const RoomDetails = ({ room }: RoomDetailsProps) => (
  <>
    <PhotoGallery photos={room.photos} title={room.title} />
    <div className="px-4 pb-32 md:grid md:grid-cols-5 md:gap-8 lg:gap-12 md:px-0 md:pb-12">
      <div className="md:col-span-3">
        <ListingHeader
          title={room.title}
          location={room.location}
          rating={room.rating}
          reviewCount={room.reviewCount}
        />
        <HostInfo host={room.host} />
        <AmenitiesGrid amenities={room.amenities} />
      </div>
      <div className="md:col-span-2 md:sticky md:top-6 md:self-start md:pt-4">
        <BookingCard
          pricePerNight={room.pricePerNight}
          minGuests={room.minGuests}
          maxGuests={room.maxGuests}
        />
      </div>
    </div>
  </>
);

export default RoomDetails;
