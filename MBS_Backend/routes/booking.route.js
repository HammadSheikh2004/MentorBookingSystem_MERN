import express from "express";
import { booking } from "../controller/booking.controller.js";
const router = express.Router();

router.post("/booking", booking);

export default router;