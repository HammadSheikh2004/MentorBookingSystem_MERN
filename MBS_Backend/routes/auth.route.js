import express from "express"
import { authenticate, getUserInfo } from "../controller/auth.controller.js";
import { getProfile, profile } from "../controller/profile.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
const router = express.Router();

router.post("/authenticate", authenticate);
router.get("/getUser/:id", getUserInfo);
router.post("/mentorProfile", authMiddleware, profile);
router.get("/getMentorProfile/:id", getProfile);

export default router;