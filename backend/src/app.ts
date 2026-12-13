
import express from "express";
import cors from "cors";

import apiRoutes from "./routes";
import {
  notFound,
  errorHandler,
} from "./middleware/error.middleware";

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/", (_req, res) => {
  res.json({
    name: "Chartify API",
    status: "running",
    version: "1.0.0",
  });
});

app.use("/api", apiRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
