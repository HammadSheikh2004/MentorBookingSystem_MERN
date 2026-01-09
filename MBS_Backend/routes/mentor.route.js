import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { getAvailability, getMentorByRole, saveAvailability } from "../controller/mentor.controller.js";

const router = express.Router();
router.post("/saveAvailability", authMiddleware, saveAvailability);
router.get("/getAvailability/:id", getAvailability);
router.get("/getMentorByRole/:name/:role", getMentorByRole);

export default router;