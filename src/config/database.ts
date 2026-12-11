import {Sequelize} from "sequelize";
import {env} from "./environment";

const sequelize = new Sequelize(
    env.DB_NAME,
    env.DB_USER,
    env.DB_PASS,
    {
        host: env.DB_HOST,
        port: env.DB_PORT,
        dialect: "postgres",
        logging: console.log,
    }
);

export default sequelize;

export const connectDatabase = async (): Promise<void> => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        console.log("Database tables synchronized.");
        console.log("Database connection established successfully.");
    } catch (error) {
        console.error("Unable to connect to the Database:", error);
        process.exit(1);
    }
};