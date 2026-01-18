import express from "express";
import { uploadFile } from "../controller/file-controller.js";
import { upload } from "../middleware/multer.js";

export const fileRouter = express.Router();

fileRouter.post("/", upload.array("file", 2), uploadFile);