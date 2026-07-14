import express from "express";
import cors from "cors";
import _fileroutes from "./routes/__fileroutes.js"; 

const app = express();

// 1. Enable Global Middlewares
app.use(cors()); 
app.use(express.json()); 

// 2. Mount API Routes
app.use("/api/files", _fileroutes);

// 3. Base/Health Check Route
app.get("/", (req, res) => {
    res.status(200).json({ message: "File Sharing API is up and running 🚀" });
});

// 4. Global Express Error Handling Middleware
// This catches file size limit breaches, validation errors, or unexpected failures
app.use((err, req, res, next) => {
    console.error("🔴 GLOBAL SERVER ERROR:", err.message);

    // Multer (e.g., file size limit exceeded)
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ 
            message: "File is too large! Maximum allowed limit is 10MB." 
        });
    }

    // Handle our custom file filter rejections
    if (err.message.includes("Invalid file type")) {
        return res.status(400).json({ message: err.message });
    }

    // Fallback for any other unexpected system errors
    return res.status(500).json({ 
        message: "Something went wrong on the server!", 
        error: err.message 
    });
});

export default app;