import mongoose from "mongoose";

export const mentorSchema = new mongoose.Schema({
    availability: [
        {
            day: String,
            slots: [String],
            date: String,
        }
    ],
    userAsMentorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        unique: true
    },

});

export default mongoose.model("Mentor", mentorSchema);