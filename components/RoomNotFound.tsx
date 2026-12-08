import Link from "next/link";

const RoomNotFound = () => (
  <div role="status" className="flex flex-col items-center gap-4 py-16 text-center">
    <h1 className="text-2xl font-semibold">Room not found</h1>
    <p className="text-zinc-500">We could not find the place you are looking for.</p>
    <Link
      href="/catalog"
      className="rounded-lg bg-rose-600 px-5 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
    >
      Back to catalog
    </Link>
  </div>
);

export default RoomNotFound;
