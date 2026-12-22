import mongoose from "mongoose";

async function connectDB(){
    try{
        await mongoose.connect(process.env.database_url)
        console.log("Database Connection Established")
    }catch (error){
        console.log(error.message)
        process.exit(1)
    }
}

export default connectDB