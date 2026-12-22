import express from "express";
import connectDB from "./config/db.js"
import dotenv from "dotenv"
dotenv.config()
await  connectDB()
const app = express()



app.listen(process.env.PORT, function () {
    console.log("the app running on the port ",process.env.PORT)
})