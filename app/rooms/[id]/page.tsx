import { Suspense } from "react";
import LoadingIndicator from "@/components/LoadingIndicator";
import RoomView from "@/components/RoomView";
import { rooms } from "@/data/rooms";

export const generateStaticParams = () => rooms.map((room) => ({ id: room.id }));

const RoomContent = async ({ params }: PageProps<"/rooms/[id]">) => {
  const { id } = await params;
  return <RoomView id={id} />;
};

const RoomPage = (props: PageProps<"/rooms/[id]">) => (
  <Suspense fallback={<LoadingIndicator label="Loading place..." />}>
    <RoomContent {...props} />
  </Suspense>
);

export default RoomPage;
