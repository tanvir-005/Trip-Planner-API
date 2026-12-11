import Destination from "./destination.model";

class DestinationRepository {
  async create(data: {
    name: string;
    location: string;
    description?: string;
    tripId: number;
  }): Promise<Destination> {
    return Destination.create(data);
  }

  async findAllByTrip(tripId: number): Promise<Destination[]> {
    return Destination.findAll({
      where: { tripId },
    });
  }

  async findById(
    id: number,
    tripId: number
  ): Promise<Destination | null> {
    return Destination.findOne({
      where: { id, tripId },
    });
  }

  async update(
    destination: Destination,
    data: {
      name?: string;
      location?: string;
      description?: string;
    }
  ): Promise<Destination> {
    return destination.update(data);
  }

  async delete(destination: Destination): Promise<void> {
    await destination.destroy();
  }
}

export default new DestinationRepository();