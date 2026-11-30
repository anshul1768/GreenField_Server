import mongoose from "mongoose";


const adminSchema= mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },

    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin", "sales"], default: "admin" },
},{ timestamps: true });

const admin= new mongoose.model("admin",adminSchema);

export default admin;