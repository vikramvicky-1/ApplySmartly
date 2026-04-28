import express from "express";
import { scrapeJob, addManualJob } from "../controllers/job.controller.js";

const router = express.Router();

// Temporarily skipping auth middleware for ease of testing during implementation
router.post("/scrape", scrapeJob);
router.post("/manual", addManualJob);

export default router;
