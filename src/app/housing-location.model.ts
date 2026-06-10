export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface HousingLocation {
  id?: number;
  name: string;
  city: string;
  state: string;
  photo: string;
  availableUnits: number;
  wifi: boolean;
  laundry: boolean;
  coordinate: Coordinate;
  price: number;
  available: boolean;
  reviews: Review[];
}
