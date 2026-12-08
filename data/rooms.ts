import { listings } from "@/data/listings";
import type { Amenity, Room } from "@/types/room";

const amenityCatalog: Record<string, Amenity> = {
  wifi: { id: "wifi", label: "Fast wifi", icon: "📶" },
  kitchen: { id: "kitchen", label: "Full kitchen", icon: "🍳" },
  pool: { id: "pool", label: "Private pool", icon: "🏊" },
  ac: { id: "ac", label: "Air conditioning", icon: "❄️" },
  parking: { id: "parking", label: "Free parking", icon: "🚗" },
  tv: { id: "tv", label: "Smart TV", icon: "📺" },
  washer: { id: "washer", label: "Washer", icon: "🧺" },
  fireplace: { id: "fireplace", label: "Fireplace", icon: "🔥" },
  beach: { id: "beach", label: "Beach access", icon: "🏖️" },
  garden: { id: "garden", label: "Garden", icon: "🌿" },
};

const pickAmenities = (ids: string[]): Amenity[] =>
  ids.flatMap((id) => {
    const amenity = amenityCatalog[id];
    return amenity ? [amenity] : [];
  });

type RoomExtras = Omit<Room, keyof (typeof listings)[number]>;

const photoLabels = ["Living area", "Bedroom", "Kitchen", "Bathroom", "Terrace", "Exterior"];

const buildPhotos = (count: number): string[] => photoLabels.slice(0, count);

const extrasById: Record<string, RoomExtras> = {
  "1": { photos: buildPhotos(6), host: { name: "Camila", yearsHosting: 8 }, amenities: pickAmenities(["wifi", "pool", "kitchen", "ac", "beach", "parking"]), minGuests: 1, maxGuests: 8 },
  "2": { photos: buildPhotos(4), host: { name: "Diego", yearsHosting: 5 }, amenities: pickAmenities(["wifi", "beach", "ac", "kitchen"]), minGuests: 1, maxGuests: 4 },
  "3": { photos: buildPhotos(3), host: { name: "Valeria", yearsHosting: 3 }, amenities: pickAmenities(["wifi", "ac", "tv", "beach", "washer"]), minGuests: 1, maxGuests: 3 },
  "4": { photos: buildPhotos(6), host: { name: "Alejandro", yearsHosting: 11 }, amenities: pickAmenities(["wifi", "garden", "kitchen", "parking", "tv", "washer", "fireplace"]), minGuests: 2, maxGuests: 12 },
  "5": { photos: buildPhotos(5), host: { name: "Sofia", yearsHosting: 6 }, amenities: pickAmenities(["wifi", "pool", "garden", "parking", "kitchen", "fireplace", "tv", "ac"]), minGuests: 2, maxGuests: 10 },
  "6": { photos: buildPhotos(4), host: { name: "Mateo", yearsHosting: 4 }, amenities: pickAmenities(["wifi", "ac", "tv", "kitchen", "washer"]), minGuests: 1, maxGuests: 4 },
  "7": { photos: buildPhotos(4), host: { name: "Lucia", yearsHosting: 2 }, amenities: pickAmenities(["wifi", "ac", "tv", "kitchen"]), minGuests: 1, maxGuests: 5 },
  "8": { photos: buildPhotos(5), host: { name: "Andres", yearsHosting: 9 }, amenities: pickAmenities(["wifi", "fireplace", "kitchen", "parking", "garden"]), minGuests: 1, maxGuests: 6 },
  "9": { photos: buildPhotos(5), host: { name: "Renata", yearsHosting: 7 }, amenities: pickAmenities(["wifi", "fireplace", "kitchen", "garden", "parking", "tv"]), minGuests: 2, maxGuests: 6 },
  "10": { photos: buildPhotos(6), host: { name: "Emilio", yearsHosting: 10 }, amenities: pickAmenities(["wifi", "garden", "kitchen", "parking", "washer", "fireplace"]), minGuests: 2, maxGuests: 9 },
};

export const rooms: Room[] = listings.flatMap((listing) => {
  const extras = extrasById[listing.id];
  return extras ? [{ ...listing, ...extras }] : [];
});

export const findRoomById = (id: string): Room | undefined =>
  rooms.find((room) => room.id === id);
