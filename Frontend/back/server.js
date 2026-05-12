import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";

import { userApp } from "./APIs/userAPI.js";
import { authorApp } from "./APIs/authorAPI.js";
import { adminApp } from "./APIs/adminAPI.js";
import { commonApp } from "./APIs/commonAPI.js";

//create express app
const app = express();

//middlewares
app.use(cors());
app.use(cookieParser());
app.use(express.json());

//routes
app.use("/user-api", userApp);
app.use("/author-api", authorApp);
app.use("/admin-api", adminApp);
app.use("/auth", commonApp);

//connect to DB
const connectDB = async () => {
  try {
    const dbUrl = process.env.DB_URL;

    if (!dbUrl) {
      throw new Error("DB_URL not found in .env file");
    }

    await mongoose.connect(dbUrl);
    console.log("MongoDB Connected ✅");

    //start server only after DB connects
    const port = process.env.PORT || 4000;
    app.listen(port, () => {
      console.log(`Server running on port ${port} 🚀`);
    });

  } catch (err) {
    console.error("Error connecting to DB ❌:", err.message);
    process.exit(1);
  }
};

connectDB();

//invalid path handler
app.use((req, res) => {
  res.status(404).json({ message: `Path ${req.url} is invalid` });
});

//error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);

  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({
      message: "Error occurred",
      error: err.message
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      message: "Duplicate field error",
      error: `${field} already exists`
    });
  }

  res.status(500).json({
    message: "Server error",
    error: "Internal server error"
  });
});