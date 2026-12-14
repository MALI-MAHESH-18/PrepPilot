import cors from "cors";
import express from "express";
import healthRoutes from "./routes/health.routes.js";

const app = express();

const allowedOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
  })
);
app.use(express.json());

app.use("/api", healthRoutes);

export default app;

