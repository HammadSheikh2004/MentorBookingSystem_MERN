import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const authenticate = async (req, res) => {
    try {
        const { username, password, role } = req.body;

        if (!username || !password || !role) {
            return res.status(400).json({ message: "All fields are required!" });
        }

        const user = await User.findOne({ username, role });
        if (!user) {
            const hashPassword = await bcrypt.hash(password, 10);
            await User.create({
                username,
                password: hashPassword,
                role
            });
            return res.status(200).json({ message: "Register successfully!" });
        } else {
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: "Invalid password" });
            }
        }
        if (user.role !== role) {
            return res.status(401).json({ message: "Invalid role" });
        }
        const jwt_key = process.env.JWT_SECREATE;
        let token = jwt.sign({ userId: user._id, role: user.role }, jwt_key, { expiresIn: "1d" });
        res.status(200).json({ message: "Signin successfully!", data: { user: user, token } });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Username already exists"
            });
        }
        return res.status(500).json({ message: `Internal server error: ${error}` })
    }
}

export const getUserInfo = async (req, res) => {
    try {
        const userId = req.params.id;
        if (userId == null) {
            return res.status(400).json({ message: 'User Not Found!' });
        } else {
            let user = await User.findById(userId);
            res.json(user);
        }
    } catch (error) {
        return res.status(500).json({ message: `Internal server error: ${error}` })
    }
}
