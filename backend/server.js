const express = require("express");
const cors = require("cors");
require("dotenv").config();
const dns = require("dns");
const resumeRoutes = require("./routes/resumeRoutes");

const authRoutes = require("./routes/authRoutes");

const app = express();
dns.setServers(["8.8.8.8", "1.1.1.1"]);

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);

app.get("/", (req, res) => {
  res.send("KVP Orbit Backend Running");
});

const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db");

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
