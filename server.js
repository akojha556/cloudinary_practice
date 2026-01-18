import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { fileRouter } from "./router/file-router.js";

const app = express();

dotenv.config();

await connectDB();

app.get("/", (req, res) => {
     res.status(200).json({ message: "Hello world." });
});

app.use("/api/upload", fileRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
     console.log(`Server is running at port ${PORT}`);
});