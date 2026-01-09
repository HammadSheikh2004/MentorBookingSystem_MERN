import Booking from "../models/Booking.js";
import { io } from "../server.js";

export const booking = async (req, res) => {
    try {
        const {
            studentId,
            mentorId,
            bookingDate,
            bookingDay,
            bookingSlot,
            bookingPurpose,
            additionalNotes
        } = req.body;

        if (!studentId || !mentorId || !bookingDate || !bookingSlot) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const bookingData = await Booking.create({
            studentId,
            mentorId,
            bookingDate,
            bookingDay,
            bookingSlot,
            bookingPurpose,
            additionalNotes
        });
        io.to(mentorId).emit("newBooking", {
            message: "New Booking Received!",
            bookingData
        });
        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            booking
        });
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server Error" });
    }
}