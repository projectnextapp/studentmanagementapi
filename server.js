const express = require("express");
const fs = require("fs");
const path = require("path");

const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = 5000;

// Middleware to parse JSON
app.use(express.json());

// Serve static files
app.use(express.static("views"));

// Custom middleware (logs requests)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/api/students", studentRoutes);

// Serve HTML page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Error handling middleware
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
