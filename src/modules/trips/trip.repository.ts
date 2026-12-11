import Trip from "./trip.model";

class TripRepository {
  async create(data: {
    title: string;
    startDate: string;
    endDate: string;
    budget: number;
    userId: number;
  }): Promise<Trip> {
    return Trip.create(data);
  }

  async findAllByUser(userId: number): Promise<Trip[]> {
    return Trip.findAll({ where: { userId } });
  }

  async findById(id: number, userId: number): Promise<Trip | null> {
    return Trip.findOne({ where: { id, userId } });
  }

  async update(
    trip: Trip,
    data: {
      title?: string;
      startDate?: string;
      endDate?: string;
      budget?: number;
    }
  ): Promise<Trip> {
    return trip.update(data);
  }

  async delete(trip: Trip): Promise<void> {
    await trip.destroy();
  }
}

export default new TripRepository();