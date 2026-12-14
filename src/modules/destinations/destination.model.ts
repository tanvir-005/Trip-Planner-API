
import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  ForeignKey,
} from "sequelize";

import sequelize from "../../config/database";
import Trip from "../trips/trip.model";

class Destination extends Model<
  InferAttributes<Destination>,
  InferCreationAttributes<Destination>
> {
  declare id: CreationOptional<number>;
  declare name: string;
  declare location: string;
  declare description: string | null;
  declare tripId: ForeignKey<Trip["id"]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

export default Destination;