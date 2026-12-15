import express, { Request, Response, NextFunction } from "express";
import userRoutes from "./modules/users/user.routes";
import errorHandler from "./middleware/error.middleware";
import authRoutes from "./modules/auth/auth.routes";
import tripRoutes from "./modules/trips/trip.routes";
import AppError from "./utils/app-error";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";

const app = express();

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Trip Planner API is running",
  });
});

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);

// Handle unmatched routes
app.use((req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
});

// Global error handler
app.use(errorHandler);

export default app;
