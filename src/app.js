import express from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";
import authRoutes from "./routes/authRoutes.js"
import workoutRoutes from "./routes/workoutRoutes.js";
import exerciseRoutes from "./routes/exerciseRoutes.js"
import { rateLimiter } from "./middleware/rateLimiter.js";
import { globalErrorHandler } from "./middleware/errorHandler.js";
import morganMiddleware from "./middleware/morganMiddleware.js";



const app = express();

app.use(express.json());


app.use(morganMiddleware)



app.use("/api/v1/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/api/v1/health", (req, res) => res.status(200).send("OK"));

app.use("/api/v1/auth", rateLimiter, authRoutes);

app.use("/api/v1/workouts", rateLimiter, workoutRoutes);
app.use("/api/v1/exercises", rateLimiter, exerciseRoutes);



app.use(globalErrorHandler);

export default app;