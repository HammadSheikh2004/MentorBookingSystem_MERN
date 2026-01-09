import mongoose from "mongoose";

const mentorProfileSchema = new mongoose.Schema(
    {
        mentorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        departmentName: {
            type: String,
            trim: true
        },

        expertise: {
            type: [String],
            default: []
        },

        isProfileUpdated: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

export default mongoose.model("MentorProfile", mentorProfileSchema);
