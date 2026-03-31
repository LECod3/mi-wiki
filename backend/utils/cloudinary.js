import { v2 as cloudinary } from "cloudinary";

  // Configuration
  export const cloudinaryClient = cloudinary.config({
    cloud_name: "dtpmzpb9w",
    api_key: "644161616767862",
    api_secret: process.env.API_SECRET, // Click 'View API Keys' above to copy your API secret
  });
