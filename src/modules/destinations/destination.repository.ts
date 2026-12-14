import Destination from "./destination.model";
import {
  DestinationEntity,
  DestinationRepository as DestinationRepositoryInterface,
  CreateDestinationData,
  UpdateDestinationData,
} from "./destination.repository.interface";

class DestinationRepository implements DestinationRepositoryInterface {
  private toEntity(destination: Destination): DestinationEntity {
    return destination.get({ plain: true }) as DestinationEntity;
  }

  async create(data: CreateDestinationData): Promise<DestinationEntity> {
    const destination = await Destination.create(data);
    return this.toEntity(destination);
  }

  async findAllByTrip(tripId: number): Promise<DestinationEntity[]> {
    const destinations = await Destination.findAll({
      where: { tripId },
    });

    return destinations.map((destination) => this.toEntity(destination));
  }

  async findById(
    id: number,
    tripId: number
  ): Promise<DestinationEntity | null> {
    const destination = await Destination.findOne({
      where: { id, tripId },
    });

    return destination ? this.toEntity(destination) : null;
  }

  async update(
    id: number,
    tripId: number,
    data: UpdateDestinationData
  ): Promise<DestinationEntity | null> {
    const destination = await Destination.findOne({
      where: { id, tripId },
    });

    if (!destination) {
      return null;
    }

    await destination.update(data);

    return this.toEntity(destination);
  }

  async delete(id: number, tripId: number): Promise<boolean> {
    const deletedCount = await Destination.destroy({
      where: { id, tripId },
    });

    return deletedCount > 0;
  }
}

export default new DestinationRepository();