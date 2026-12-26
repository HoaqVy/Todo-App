
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import { verifyEmailConnection } from "./services/emailServices.js";

dotenv.config();

const app = express();

// Middleware
// app.use(cors());

app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        credentials: true,
    })
);

app.use(express.json());

app.use("/api/auth", authRoutes)
app.use("/api/tasks", taskRoutes)

app.get("/api/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Frontend connected to Backend successfully!",
    });
});

// Health check API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend API is running!",
    });
});

// Start server
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;
        await verifyEmailConnection()

        app.listen(PORT, () => {
            console.log(
                `Server running at http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
