import express from "express";
import cors from "cors";
import schemeRoutes from "./routes/schemeRoutes.js"; 
import userRoutes from "./routes/userRoutes.js";
import eligibilityRoutes from "./routes/eligibilityRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/schemes", schemeRoutes);
app.use("/api/users", userRoutes);
app.use("/api/eligibility", eligibilityRoutes);
app.use("/api/ai", aiRoutes);

export default app;