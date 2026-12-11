import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/database";
import User from "../users/user.model";

class Trip extends Model {
  declare id: number;
  declare title: string;
  declare startDate: string;
  declare endDate: string;
  declare budget: string;
  declare userId: number;
}

Trip.init(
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
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    budget: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: "id",
      },
      onDelete: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "trips",
    timestamps: true,
  }
);

Trip.belongsTo(User, { foreignKey: "userId", as: "owner" });
User.hasMany(Trip, { foreignKey: "userId", as: "trips" });

export default Trip;