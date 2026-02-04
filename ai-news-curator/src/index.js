import "dotenv/config";
import express from "express";
import cors from "cors";
import "./scheduler/cron.js";
import apiRoutes from "./routes/api.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use("/api", apiRoutes);

app.listen(PORT, () => {
console.log(`🚀 AI News Curator started on http://localhost:${PORT}`);
});