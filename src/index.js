const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");
const userRoute = require("./routes/userRoutes");

const app = express();

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("DB connection successfully!");
  })
  .catch((e) => {
    console.log("Error", e);
  });

app.use(cors());
app.use(express.json());

// User routes
app.use("/api/auth", userRoute);

// Example of a simple route for testing
app.get('/api', (req, res) => {
    res.send('Hello, world!');
});

// Prevent caching for the `/all-users` route by adding cache-control headers
app.get('/api/auth/all-users', async (req, res) => {
  try {
    // Disable caching for this endpoint
    res.set('Cache-Control', 'no-store'); // Prevent caching
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    
    // Assuming you're getting users from the database
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Start the server
const server = app.listen(process.env.PORT || 5000, () => {
  console.log(`Server is running on port:${process.env.PORT}`);
});
