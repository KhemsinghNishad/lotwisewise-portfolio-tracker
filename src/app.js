import express from "express";
import cors from "cors";

import bodyParser from "body-parser";
import tradeRoutes from "./routes/trade.routes.js";

const app = express();
app.use(cors());
app.use(
  cors({
    origin: "http://localhost:3000", // your Next.js frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // allow cookies if needed
  })
);
app.use(bodyParser.json());
app.use("/api", tradeRoutes);

export default app;
