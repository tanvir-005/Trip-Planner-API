import {
  CreationAttributes,
  InferAttributes,
} from "sequelize";

import Itinerary from "./itinerary.model";

import {
  ItineraryEntity,
  ItineraryRepository as ItineraryRepositoryInterface,
  CreateItineraryData,
  UpdateItineraryData,
} from "./itinerary.repository.interface";

class ItineraryRepository implements ItineraryRepositoryInterface {
  private toEntity(itinerary: Itinerary): ItineraryEntity {
    return itinerary.get({ plain: true }) as ItineraryEntity;
  }

  async create(data: CreateItineraryData): Promise<ItineraryEntity> {
    const itinerary = await Itinerary.create(
      data as unknown as CreationAttributes<Itinerary>
    );

    return this.toEntity(itinerary);
  }

  async findAllByTrip(tripId: number): Promise<ItineraryEntity[]> {
    const itineraries = await Itinerary.findAll({
      where: { tripId },
      order: [["date", "ASC"]],
    });

    return itineraries.map((itinerary) => this.toEntity(itinerary));
  }

  async findById(
    id: number,
    tripId: number
  ): Promise<ItineraryEntity | null> {
    const itinerary = await Itinerary.findOne({
      where: { id, tripId },
    });

    return itinerary ? this.toEntity(itinerary) : null;
  }

  async update(
    id: number,
    tripId: number,
    data: UpdateItineraryData
  ): Promise<ItineraryEntity | null> {
    const itinerary = await Itinerary.findOne({
      where: { id, tripId },
    });

    if (!itinerary) {
      return null;
    }

    await itinerary.update(
      data as unknown as Partial<InferAttributes<Itinerary>>
    );

    return this.toEntity(itinerary);
  }

  async delete(id: number, tripId: number): Promise<boolean> {
    const deletedCount = await Itinerary.destroy({
      where: { id, tripId },
    });

    return deletedCount > 0;
  }
}

export default new ItineraryRepository();
