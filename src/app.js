import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import feedRoutes from "./routes/feedRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "RSS Feed Engine API",
  });
});

app.use("/api/feeds", feedRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message || "Server error",
  });
});

export default app;