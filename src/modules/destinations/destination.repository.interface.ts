export interface DestinationEntity {
  id: number;
  name: string;
  location: string;
  description: string | null;
  tripId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDestinationData {
  name: string;
  location: string;
  description?: string;
  tripId: number;
}

export interface UpdateDestinationData {
  name?: string;
  location?: string;
  description?: string;
}

export interface DestinationRepository {
  create(data: CreateDestinationData): Promise<DestinationEntity>;

  findAllByTrip(tripId: number): Promise<DestinationEntity[]>;

  findById(
    id: number,
    tripId: number
  ): Promise<DestinationEntity | null>;

  update(
    id: number,
    tripId: number,
    data: UpdateDestinationData
  ): Promise<DestinationEntity | null>;

  delete(id: number, tripId: number): Promise<boolean>;
}