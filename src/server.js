
// require("dotenv").config();

// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes"); // ADD THIS

// const app = express();

// app.use(cors());
// app.use(express.json());

// // ADD THIS
// app.use("/api/auth", authRoutes);

// app.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "CRM Backend API is running!"
//   });
// });

// const PORT = process.env.PORT || 5000;

// const startServer = async () => {
//   await connectDB();

//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });
// };

// startServer();




require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const enquiryRoutes = require("./routes/enquiryRoutes"); // NEW

const app = express();

app.use(cors());
app.use(express.json());

// REGISTER AND LOGIN ROUTES
app.use("/api/auth", authRoutes);

// ENQUIRY AND LEAD MANAGEMENT ROUTES
app.use("/api/enquiries", enquiryRoutes); // NEW

// HOME ROUTE
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CRM Backend API is running!"
  });
});

// PROTECTED PROFILE ROUTE (JWT TEST)
app.get("/api/auth/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authentication successful!",
    employee: req.employee
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
