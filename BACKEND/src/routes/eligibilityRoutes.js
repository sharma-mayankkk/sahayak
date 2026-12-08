import express from "express";
import { checkEligibility } from "../controllers/eligibilityController.js";

const router = express.Router();

router.get("/:userId", checkEligibility);

export default router;