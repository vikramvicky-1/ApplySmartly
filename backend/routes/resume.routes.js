import express from "express";
import { createOrUpdateResume, getResume, getAllResumes, generateAndUploadPdf, uploadAndParseResume, optimizeResume } from "../controllers/resume.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB Limit

const router = express.Router();

router.post("/", protectRoute, createOrUpdateResume);
router.get("/", protectRoute, getAllResumes);
router.post("/upload", protectRoute, upload.single('resume'), uploadAndParseResume);
router.get("/:id", protectRoute, getResume);
router.post("/pdf-generate", protectRoute, generateAndUploadPdf);
router.post("/optimize", protectRoute, optimizeResume);

export default router;
