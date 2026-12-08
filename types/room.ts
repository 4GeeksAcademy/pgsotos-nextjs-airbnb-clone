import type { Listing } from "./listing";

export interface Host {
  name: string;
  yearsHosting: number;
}

export interface Amenity {
  id: string;
  label: string;
  icon: string;
}

export interface Room extends Listing {
  photos: string[];
  host: Host;
  amenities: Amenity[];
  minGuests: number;
  maxGuests: number;
}
