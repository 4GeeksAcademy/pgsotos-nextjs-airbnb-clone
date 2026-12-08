"use client";

import BackLink from "@/components/BackLink";
import LoadingIndicator from "@/components/LoadingIndicator";
import RoomDetails from "@/components/RoomDetails";
import RoomNotFound from "@/components/RoomNotFound";
import { useRoom } from "@/hooks/useRoom";

interface RoomViewProps {
  id: string;
}

const RoomView = ({ id }: RoomViewProps) => {
  const { room, loading } = useRoom(id);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 md:px-6">
      <div className="px-2 py-2 md:px-0">
        <BackLink href="/catalog" label="Back to catalog" />
      </div>
      {loading ? (
        <LoadingIndicator label="Loading place..." />
      ) : room ? (
        <RoomDetails key={room.id} room={room} />
      ) : (
        <RoomNotFound />
      )}
    </main>
  );
};

export default RoomView;
