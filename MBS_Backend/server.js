import express from "express";
import dotenv from "dotenv"
import { connectDb } from "./config/db.js";
import authRoute from "./routes/auth.route.js"
import mentorRoute from "./routes/mentor.route.js";
import bookingRoute from "./routes/booking.route.js";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
dotenv.config();
connectDb();

const app = express();
app.use(express.json());
app.use(cors());

const server = http.createServer(app);

app.use("/api/auth", authRoute);
app.use("/api/mentor", mentorRoute);
app.use("/api/booking", bookingRoute);

export const io = new Server(server, {
    cors: {
        origin: "*"
    }
})

io.on("connection", (socket) => {
    console.log("Socket", socket.id);
    socket.on("joinMentor", (mentorId) => {
        socket.join(mentorId);
        console.log(`Mentor joined room: ${mentorId}`);
    });
    socket.on("disconnect", () => {
        console.log("Socket disconnected");
    });
})

const port = process.env.PORT
server.listen(process.env.PORT, () => {
    console.log(`localhost connect on port ${port}`);
})