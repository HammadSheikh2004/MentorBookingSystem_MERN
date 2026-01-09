import mongoose from "mongoose";


export const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "mentor", "student"],
        required: true
    },
},
    { timestamps: true }

);

export default mongoose.model("User", userSchema);