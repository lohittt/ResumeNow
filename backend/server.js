import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;


//DB Connection
await  connectDB();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
    res.send("Server is running");
});

app.use("/api/users", userRoutes);
app.use("/api/resumes", resumeRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

