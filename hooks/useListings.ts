"use client";

import { useEffect, useState } from "react";
import { listings as mockListings } from "@/data/listings";
import type { Listing } from "@/types/listing";

const LOADING_DELAY_MS = 1000;

export const useListings = () => {
  const [data, setData] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(mockListings);
      setLoading(false);
    }, LOADING_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return { listings: data, loading };
};
