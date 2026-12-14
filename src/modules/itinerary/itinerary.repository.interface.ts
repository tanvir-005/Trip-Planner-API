export interface ItineraryEntity {
  id: number;
  title: string;
  description: string | null;
  date: string;
  estimatedCost: string;
  tripId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateItineraryData {
  title: string;
  description?: string;
  date: string;
  estimatedCost: number;
  tripId: number;
}

export interface UpdateItineraryData {
  title?: string;
  description?: string;
  date?: string;
  estimatedCost?: number;
}

export interface ItineraryRepository {
  create(data: CreateItineraryData): Promise<ItineraryEntity>;

  findAllByTrip(tripId: number): Promise<ItineraryEntity[]>;

  findById(
    id: number,
    tripId: number
  ): Promise<ItineraryEntity | null>;

  update(
    id: number,
    tripId: number,
    data: UpdateItineraryData
  ): Promise<ItineraryEntity | null>;

  delete(id: number, tripId: number): Promise<boolean>;
}
