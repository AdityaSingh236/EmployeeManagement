require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./utils/db");

const app = express();

/* Connect to MongoDB */
connectDB();

/* Middlewares */
app.use(cors({
  origin: "http://localhost:3000",
  credentials: false
}));
app.use(express.json());

/* Routes */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/employee", require("./routes/empRoutes"));

/* Test route */
app.post("/test", (req, res) => {
  console.log("📩 Received body:", req.body);
  res.json({ receivedBody: req.body });
});

/* Health check */
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true, time: new Date().toISOString() });
});

module.exports = app;
