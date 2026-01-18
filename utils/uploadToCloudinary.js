import cloudinary from "../config/cloudinary.js";
import fs from "fs";

export const uploadToCloudinary = async (localFilePath) => {
     try {
          const uploadResults = await cloudinary.uploader.upload(localFilePath, {
               folder: "uploads"
          });

          //Delete after upload to cloudinary
          fs.unlinkSync(localFilePath);
          return uploadResults;
     } catch (error) {
          if (fs.existsSync(localFilePath)) {
               fs.unlinkSync(localFilePath);
          }
          throw error;
     }
};