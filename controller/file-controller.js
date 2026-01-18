import asyncHandler from "express-async-handler";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

export const uploadFile = asyncHandler(async (req, res) => {
     const files = req.files;
     console.log(files);


     if (!files || files.length === 0) {
          res.status(400);
          throw new Error("Files is not available!");
     }

     const response = [];

     for (let i = 0; i < files.length; i++) {
          const result = await uploadToCloudinary(files[i].path);
          response.push({
               publicId: result.public_id,
               secureUrl: result.secure_url
          });
     }
     res.status(200).json({ message: "Uploaded to cloudinary", response });
});