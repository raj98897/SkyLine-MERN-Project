
export type PropertyType = 'Apartment' | 'Villa' | 'Bungalow' | 'Office' | 'Commercial';
export type ListingStatus = 'Buy' | 'Rent' | 'Sell';

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  status: ListingStatus;
  price: number;
  location: string;
  city: string;
  bedrooms?: number;
  bathrooms?: number;
  area: number; // in sq ft
  imageUrl: string;
  description: string;
  featured: boolean;
  amenities: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
