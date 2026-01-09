import User from "../models/User.js";
import MentorProfile from "../models/Profile.js";
import Profile from "../models/Profile.js";

export const profile = async (req, res) => {
    try {
        const userId = req.user?.userId; 

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized. Please signin again."
            });
        }

        const mentor = await User.findById(userId);
        if (!mentor) {
            return res.status(404).json({ message: "Mentor not found!" });
        }

        const { departmentName, expertise = [] } = req.body;

        let mentorProfile = await MentorProfile.findOne({ mentorId: userId });

        if (mentorProfile) {
            mentorProfile.departmentName = departmentName;
            mentorProfile.expertise = expertise;
            mentorProfile.isProfileUpdated = true;
            await mentorProfile.save();

            return res.status(200).json({
                message: "Profile updated successfully",
                data: mentorProfile
            });
        } else {
            mentorProfile = await MentorProfile.create({
                mentorId: userId,
                departmentName,
                expertise,
                isProfileUpdated: true
            });

            return res.status(201).json({
                message: "Profile created successfully",
                data: mentorProfile
            });
        }
    } catch (error) {
        console.error("Profile Error:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

export const getProfile = async (req, res) => {
    try {
        const userId = req.params.id;
        if (userId == null) {
            return res.status(400).json({ message: 'User Not Found!' });
        } else {
            let user = await Profile.find({mentorId: userId});
            res.json(user);
        }
    } catch (error) {
        return res.status(500).json({ message: `Internal server error: ${error}` })
    }
}