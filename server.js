require("dotenv").config(); // must run first so process.env is populated

const express = require("express");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Middleware: parses JSON request bodies into req.body
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Task Management API is running" });
});

// All task endpoints live under /api/tasks
app.use("/api/tasks", taskRoutes);

// Order matters: 404 handler, then the error handler, both after all routes.
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start listening only after the database is connected.
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
