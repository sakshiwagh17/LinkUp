import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./lib/db.js";
import cookieParser from 'cookie-parser';
import cors from 'cors';
import authRoute from "./routes/authRoute.js";
import messageRoute from "./routes/messageRoute.js";
dotenv.config();

const app = express();
// Middleware to parse JSON
app.use(express.json());

// If you're accepting form-data
app.use(express.urlencoded({ extended: true }));
//To decoded the cookie
app.use(cookieParser());
const PORT = process.env.PORT || 5001;
app.use(cors({
  origin:"http://localhost:5173/",
  credentials:true
}))

app.use("/api/auth", authRoute);
app.use("/api/message",messageRoute)

app.listen(PORT, () => {
  console.log("Server is running on Port 5001");
  connectDB();
});
