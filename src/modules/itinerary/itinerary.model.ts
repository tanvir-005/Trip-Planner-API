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

class Itinerary extends Model<
  InferAttributes<Itinerary>,
  InferCreationAttributes<Itinerary>
> {
  declare id: CreationOptional<number>;
  declare title: string;
  declare description: string | null;
  declare date: string;
  declare estimatedCost: string;
  declare tripId: ForeignKey<Trip["id"]>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Itinerary.init(
  {
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    estimatedCost: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      defaultValue: 0,
    },
    tripId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Trip,
        key: "id",
      },
      onDelete: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "itineraries",
    timestamps: true,
  }
);

Itinerary.belongsTo(Trip, {
  foreignKey: "tripId",
  as: "trip",
});

Trip.hasMany(Itinerary, {
  foreignKey: "tripId",
  as: "itineraries",
});

export default Itinerary;
