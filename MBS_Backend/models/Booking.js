import mongoose from "mongoose";

export const BookingSchema = new mongoose.Schema({
    bookingId: {
        type: mongoose.Schema.Types.ObjectId,
        unique: true
    },
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    mentorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Mentor"
    },
    bookingDate: {
        type: String,
        required: true
    },
    bookingDay: {
        type: String,
        required: true
    },
    bookingSlot: {
        type: String,
        required: true
    },
    bookingPurpose: {
        type: String,
        required: true
    },
    additionalNotes: {
        type: String,
    },
    status: {
        type: String,
        default: 'pending'
    }
}, { timestamps: true });

export default mongoose.model("Booking", BookingSchema)