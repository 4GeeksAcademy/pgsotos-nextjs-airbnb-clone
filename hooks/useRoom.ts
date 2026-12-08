"use client";

import { useEffect, useState } from "react";
import { findRoomById } from "@/data/rooms";
import type { Room } from "@/types/room";

const LOADING_DELAY_MS = 1000;

interface LoadedRoom {
  id: string;
  room: Room | undefined;
}

export const useRoom = (id: string) => {
  const [loaded, setLoaded] = useState<LoadedRoom | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded({ id, room: findRoomById(id) });
    }, LOADING_DELAY_MS);
    return () => clearTimeout(timer);
  }, [id]);

  // Loading whenever the data on hand belongs to a different id (covers id changes).
  const loading = loaded?.id !== id;
  return { room: loading ? undefined : loaded.room, loading };
};
