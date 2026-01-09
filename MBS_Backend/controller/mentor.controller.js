import Mentor from "../models/Mentor.js";
import Profile from "../models/Profile.js";
import User from "../models/User.js";

export const saveAvailability = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { availability } = req.body;
        let mentor = await Mentor.findOne({ userAsMentorId: userId });
        if (mentor) {
            mentor.availability = availability;
            await mentor.save();
        } else {
            mentor = await Mentor.create({
                userAsMentorId: userId,
                availability,
            });
        }
        res.status(200).json({
            message: "Availability saved successfully",
            data: mentor,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
}

export const getAvailability = async (req, res) => {
    try {
        const userId = req.params.id;
        if (userId == null) {
            return res.status(400).json({ message: 'User Not Found!' });
        } else {
            let user = await Mentor.findOne({ userAsMentorId: userId });
            res.json(user);
        }
    } catch (error) {
        return res.status(500).json({ message: `Internal server error: ${error}` })
    }
}

export const getMentorByRole = async (req, res) => {
  try {
    const mentorName = req.params.name;
    const role = req.params.role;

    // Find the user first
    const user = await User.findOne({ username: mentorName, role: role });
    if (!user) {
      return res.status(404).json({ message: "Mentor not found!" });
    }

    // Get mentor availability
    const mentor = await Mentor.findOne({ userAsMentorId: user._id });
    
    // Get mentor profile
    const profile = await Profile.findOne({ mentorId: user._id });

    // Combine data
    const mentorData = {
      ...user.toObject(),
      availability: mentor?.availability || [],
      departmentName: profile?.departmentName || "",
      expertise: profile?.expertise || [],
    };

    res.json(mentorData);

  } catch (error) {
    return res.status(500).json({ message: `Internal server error: ${error}` });
  }
};