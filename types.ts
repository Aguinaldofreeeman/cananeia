
export interface TouristSpot {
  id: string;
  name: string;
  image: string;
}

export interface City {
  id: string;
  name: string;
  image: string;
  spots: TouristSpot[];
}

export interface SpotDetails {
  description: string;
  whatToDo: string[];
  estimatedCost: string;
  reviewSummary: string;
  tips: string[];
}
