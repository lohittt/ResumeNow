import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const mongoDBURL = process.env.MONGODB_URL;

        if (!mongoDBURL) {
            throw new Error("MONGODB_URL is not defined in environment variables");
        }

        await mongoose.connect(mongoDBURL);

        console.log("MongoDB connected successfully");

    } catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        process.exit(1);
    }
};

export default connectDB;