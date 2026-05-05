import mongoose from "mongoose";

export const connectDB = async () => {
    console.log("DB URI:", process.env.MONGODB_URI); // 👈 move this UP

    if (mongoose.connection.readyState >= 1) return;

    await mongoose.connect(process.env.MONGODB_URI!, {
        dbName: "taskmanager" // 👈 force correct DB
    });
};