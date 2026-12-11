import Itinerary from "./itinerary.model";

class ItineraryRepository {
  async create(data: {
    title: string;
    description?: string;
    date: string;
    estimatedCost: number;
    tripId: number;
  }): Promise<Itinerary> {
    return Itinerary.create(data);
  }

  async findAllByTrip(tripId: number): Promise<Itinerary[]> {
    return Itinerary.findAll({
      where: { tripId },
      order: [["date", "ASC"]],
    });
  }

  async findById(
    id: number,
    tripId: number
  ): Promise<Itinerary | null> {
    return Itinerary.findOne({
      where: { id, tripId },
    });
  }

  async update(
    itinerary: Itinerary,
    data: {
      title?: string;
      description?: string;
      date?: string;
      estimatedCost?: number;
    }
  ): Promise<Itinerary> {
    return itinerary.update(data);
  }

  async delete(itinerary: Itinerary): Promise<void> {
    await itinerary.destroy();
  }
}

export default new ItineraryRepository();