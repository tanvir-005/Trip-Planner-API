import express from "express";
import userRoutes from "./modules/users/user.routes";
import errorHandler from "./middleware/error.middleware";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Trip Planner API is running",
  });
});

app.use("/api/users", userRoutes);
app.use(errorHandler);

export default app;