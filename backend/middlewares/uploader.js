import multer from "multer";

const storage = multer.memoryStorage()
export const upload = multer({ storage })

//const { CloudinaryStorage } = require("multer-storage-cloudinary");
//function uploadMiddleware(folderName) {}
//module.exports = uploadMiddleware;
