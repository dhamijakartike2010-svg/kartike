export interface Location {
  id: string;
  name: string;
  image: string;
  description?: string;
}

export interface Country extends Location {
  continent: string;
}
export interface State extends Location {
  countryId: string;
}
export interface City extends Location {
  stateId: string;
}

export interface Venue {
  id: string;
  cityId: string;
  name: string;
  image: string;
  gallery?: string[];
  category: 'Hotel' | 'Sight' | 'Restaurant';
  rating: number;
  priceLevel: 1 | 2 | 3 | 4; // $ to $$$$
  price?: string;
  description: string;
  lat?: number;
  lng?: number;
  moods?: string[];
  sustainabilityScore?: number; // 0-10
}
