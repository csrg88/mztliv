export enum UserRole {
  ADMIN = 'ADMIN',
  AGENCY = 'AGENCY',
  AGENT = 'AGENT',
  BUYER = 'BUYER'
}

export enum PropertyType {
  HOUSE = 'HOUSE',
  APARTMENT = 'APARTMENT',
  COMMERCIAL = 'COMMERCIAL',
  LAND = 'LAND'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  agencyId?: string; // For Agents
  avatar?: string;
}

export interface Agency {
  id: string;
  name: string;
  email: string; // Admin email for agency
  logo?: string;
  description?: string;
  phone?: string;
  address?: string;
  rating: number;
  reviewCount: number;
}

export interface Review {
  id: string;
  agencyId: string;
  authorName: string;
  rating: number; // 1-5
  comment: string;
  timestamp: number;
}

export interface Property {
  id: string;
  agentId: string;
  agencyId: string;
  title: string;
  description: string;
  price: number;
  size: number; // Square feet/meters
  location: string; // City/Neighborhood
  neighborhood: string;
  bedrooms: number;
  bathrooms: number;
  type: PropertyType;
  images: string[];
  videoUrl?: string;
  featuredImageIndex: number;
  createdAt: number;
  lat: number;
  lng: number;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  buyerName: string;
  buyerPhone: string;
  buyerEmail?: string;
  offerAmount: number;
  message: string;
  timestamp: number;
}

export type Language = 'en' | 'es';

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  minSize: number;
  maxSize: number;
  bedrooms: number | '';
  bathrooms: number | '';
  type: PropertyType | '';
  location: string;
}