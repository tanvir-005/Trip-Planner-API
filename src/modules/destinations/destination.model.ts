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

Destination.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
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
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "destinations",
    timestamps: true,
  }
);

Destination.belongsTo(Trip, {
  foreignKey: "tripId",
  as: "trip",
});

Trip.hasMany(Destination, {
  foreignKey: "tripId",
  as: "destinations",
});

export default Destination;
