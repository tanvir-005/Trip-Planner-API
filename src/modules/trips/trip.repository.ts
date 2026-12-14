import Trip from "./trip.model";
import {
  CreateTripData,
  TripEntity,
  TripRepository,
  UpdateTripData,
} from "./trip.repository.interface";

class SequelizeTripRepository implements TripRepository {
  private toEntity(trip: Trip): TripEntity {
    const row = trip.get({ plain: true }) as {
      id: number;
      title: string;
      startDate: string;
      endDate: string;
      budget: string | number;
      userId: number;
      createdAt: Date;
      updatedAt: Date;
    };

    return {
      ...row,
      budget: Number(row.budget),
    };
  }

  async create(data: CreateTripData): Promise<TripEntity> {
    const trip = await Trip.create({
      ...data,
      budget: String(data.budget),
    });
    return this.toEntity(trip);
  }

  async findAllByUser(userId: number): Promise<TripEntity[]> {
    const trips = await Trip.findAll({ where: { userId } });
    return trips.map((trip) => this.toEntity(trip));
  }

  async findById(
    id: number,
    userId: number
  ): Promise<TripEntity | null> {
    const trip = await Trip.findOne({ where: { id, userId } });

    return trip ? this.toEntity(trip) : null;
  }

  async update(
    id: number,
    userId: number,
    data: UpdateTripData
  ): Promise<TripEntity | null> {
    const trip = await Trip.findOne({ where: { id, userId } });

    if (!trip) {
      return null;
    }

    const { budget, ...otherFields } = data;

    await trip.update({
      ...otherFields,
      ...(budget !== undefined ? { budget: String(budget) } : {}),
    });
    return this.toEntity(trip);
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const deletedCount = await Trip.destroy({
      where: { id, userId },
    });

    return deletedCount > 0;
  }
}

export default new SequelizeTripRepository();
