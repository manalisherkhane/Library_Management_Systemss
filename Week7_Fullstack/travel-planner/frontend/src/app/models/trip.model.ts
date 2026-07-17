export interface Trip {
  id?: number;
  destination: string;
  description: string;
  startDate: string; 
  endDate: string;
  budget: number;
  imageUrl?: string;
}
