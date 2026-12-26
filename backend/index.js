import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRoute from "./router/book.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use("/Book", bookRoute);

// connect() is asynchronous, so wait for it before saying it worked
try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
} catch (error) {
  console.error("Could not connect to MongoDB:", error.message);
  process.exit(1);
}
