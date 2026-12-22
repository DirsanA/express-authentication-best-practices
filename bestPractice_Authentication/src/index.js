import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";


dotenv.config();
await connectDB();

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`App running on port ${PORT}`);
});   