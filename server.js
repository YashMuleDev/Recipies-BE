// ==========================
// server.js (Backend entry)
// ==========================

// Import required modules
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connect = require("./config/db"); // MongoDB connection function
const authRoutes = require("./routes/authRoutes"); // Authentication routes
const recipeRoutes = require("./routes/recipeRoutes"); // Recipe routes
const { errorHandler } = require("./middleware/errorHandler"); // Custom error handler

// Load environment variables from .env file
dotenv.config();

// Create Express app
const app = express();

// Set server port (from .env or default 3000)
const port = process.env.PORT || 3000;

// ==========================
// Database Connection
// ==========================
connect(); // Connect to MongoDB

// ==========================
// Middleware
// ==========================

// Enable CORS (Cross-Origin Resource Sharing)
// This allows frontend (Netlify + local dev) to call the backend
app.use(
  cors({
    origin: [
      "http://localhost:5173", // local dev (Vite default port)
      "http://localhost:5174", // sometimes Vite uses this
      "https://yash-mule-recipehub.netlify.app", // ✅ Netlify deployed frontend
    ],
    methods: ["GET", "POST", "PUT", "DELETE"], // allowed HTTP methods
    credentials: true, // allow cookies/auth headers if needed
  })
);

// Parse incoming JSON requests
app.use(express.json());

// Debugging middleware → logs every API request path + method
app.use((req, res, next) => {
  console.log(`API Path: ${req.method} ${req.originalUrl}`);
  next();
});

// ==========================
// Routes
// ==========================

// Authentication routes (/api/auth/register, /api/auth/login, etc.)
app.use("/api/auth", authRoutes);

// Recipe routes (/api/recipe/create, /api/recipe/all, etc.)
app.use("/api/recipe", recipeRoutes);

// ==========================
// Error Handler
// ==========================
app.use(errorHandler); // Handles errors gracefully

// ==========================
// Server Start
// ==========================
app.listen(port, () => {
  console.log(`✅ Server is running on port ${port}`);
});
