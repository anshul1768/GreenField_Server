import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const connectDB=async()=>{
    const connect=await mongoose.connect(process.env.MONGO_DB_URI);
    if(connect){
        console.log(`MongoDB connected successfully`);
    }
    else{
        throw new Error("Mongo db connection error",error);
        process.exit(1);
    }
}

export default connectDB;