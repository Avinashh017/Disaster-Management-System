const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 ROUTES
app.use("/api/auth", require("./routes/auth"));
app.use("/api/disasters", require("./routes/disasterRoutes"));
app.use("/uploads", express.static("uploads"));

// 🔥 CONNECT DB
mongoose.connect("mongodb://127.0.0.1:27017/disasterDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("Server running on port 5000"));