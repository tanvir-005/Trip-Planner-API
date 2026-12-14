export interface TripEntity {
  id: number;
  title: string;
  startDate: string;
  endDate: string;
  budget: number;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTripData {
  title: string;
  startDate: string;
  endDate: string;
  budget: number;
  userId: number;
}

export interface UpdateTripData {
  title?: string;
  startDate?: string;
  endDate?: string;
  budget?: number;
}

export interface TripRepository {
  create(data: CreateTripData): Promise<TripEntity>;

  findAllByUser(userId: number): Promise<TripEntity[]>;

  findById(id: number, userId: number): Promise<TripEntity | null>;

  update(
    id: number,
    userId: number,
    data: UpdateTripData
  ): Promise<TripEntity | null>;

  delete(id: number, userId: number): Promise<boolean>;
}
