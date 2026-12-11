import express from "express";
import userRoutes from "./modules/users/user.routes";
import errorHandler from "./middleware/error.middleware";
import authRoutes from "./modules/auth/auth.routes";
import tripRoutes from "./modules/trips/trip.routes";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Trip Planner API is running",
  });
});

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);
app.use(errorHandler);

export default app;