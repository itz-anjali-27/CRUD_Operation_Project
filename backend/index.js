import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import userRoute from "./routes/userRoute.js";
import cors from "cors";
dotenv.config();
const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use(cors());
app.use("/api/user", userRoute);
// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI).then(() => 
    console.log("MongoDB connected")).catch((err) => 
        console.log(err));



// Define routes
app.get("/", (req, res) => {
  res.send("Hello World!");
});
// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});