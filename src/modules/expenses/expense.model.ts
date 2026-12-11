import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/database";
import Trip from "../trips/trip.model";

export type ExpenseType =
  | "ACCOMMODATION"
  | "TRANSPORT"
  | "FOOD"
  | "ACTIVITY";

class Expense extends Model {
  declare id: number;
  declare title: string;
  declare amount: string;
  declare type: ExpenseType;
  declare date: string;
  declare description: string | null;
  declare details: Record<string, unknown>;
  declare tripId: number;
}

Expense.init(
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
    amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM(
        "ACCOMMODATION",
        "TRANSPORT",
        "FOOD",
        "ACTIVITY"
      ),
      allowNull: false,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    details: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: {},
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
    tableName: "expenses",
    timestamps: true,
  }
);

Expense.belongsTo(Trip, {
  foreignKey: "tripId",
  as: "trip",
});

Trip.hasMany(Expense, {
  foreignKey: "tripId",
  as: "expenses",
});

export default Expense;