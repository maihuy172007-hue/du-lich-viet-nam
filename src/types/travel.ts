export type RegionId = "bac" | "trung" | "nam";

export interface RegionInfo {
  id: RegionId;
  name: string;
  tagline: string;
  description: string;
  image: string;
  accentColor: string;
  badgeClass: string;
  soundLabel: string;
}

export interface ItineraryDay {
  day: string;
  title: string;
  activities: string[];
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  province: string;
  region: RegionId;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  videoEmbedUrl: string;
  audioUrl?: string;
  soundLabel: string;
  bestTime: string;
  budgetPerDay: string;
  rating: number;
  highlights: string[];
  specialties: string[];
  itinerary: ItineraryDay[];
}

export interface Review {
  id: string;
  destinationId: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export type TourStyle =
  | "gia-dinh"
  | "tiet-kiem"
  | "cao-cap"
  | "kham-pha";

export interface TravelAgency {
  id: string;
  name: string;
  shortTag: string;
  regions: (RegionId | "all")[];
  regionLabel: string;
  styles: TourStyle[];
  rating: number;
  reviewCount: number;
  priceRange: string;
  hotline: string;
  website: string;
  description: string;
  featuredTours: string[];
  perks: string[];
}
