import "dotenv/config";
import app from "./app";
import {connectDatabase} from "./config/database"
import {env} from "./config/environment"
import "./modules/trips/trip.model";
import "./modules/destinations/destination.model";
import "./modules/itinerary/itinerary.model";
import "./modules/expenses/expense.model";

const PORT = env.PORT;

const startServer = async (): Promise<void> => {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  })
}

startServer();