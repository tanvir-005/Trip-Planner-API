import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/database";
import Trip from "../trips/trip.model";

class Itinerary extends Model {
  declare id: number;
  declare title: string;
  declare description: string | null;
  declare date: string;
  declare estimatedCost: string;
  declare tripId: number;
}

Itinerary.init(
  {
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