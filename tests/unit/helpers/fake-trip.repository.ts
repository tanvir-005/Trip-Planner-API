
import type {
  CreateTripData,
  TripEntity,
  TripRepository,
  UpdateTripData,
} from "../../../src/modules/trips/trip.repository.interface";

export class FakeTripRepository implements TripRepository {
  private trips: TripEntity[] = [];
  private nextId = 1;

  async create(data: CreateTripData): Promise<TripEntity> {
    const now = new Date();

    const trip: TripEntity = {
      id: this.nextId++,
      ...data,
      createdAt: now,
      updatedAt: now,
    };

    this.trips.push(trip);

    return trip;
  }

  async findAllByUser(userId: number): Promise<TripEntity[]> {
    return this.trips.filter((trip) => trip.userId === userId);
  }

  async findById(
    id: number,
    userId: number
  ): Promise<TripEntity | null> {
    return (
      this.trips.find(
        (trip) => trip.id === id && trip.userId === userId
      ) ?? null
    );
  }

  async update(
    id: number,
    userId: number,
    data: UpdateTripData
  ): Promise<TripEntity | null> {
    const trip = await this.findById(id, userId);

    if (!trip) {
      return null;
    }

    Object.assign(trip, data, { updatedAt: new Date() });

    return trip;
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const index = this.trips.findIndex(
      (trip) => trip.id === id && trip.userId === userId
    );

    if (index === -1) {
      return false;
    }

    this.trips.splice(index, 1);
    return true;
  }
}
