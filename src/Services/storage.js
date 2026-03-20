import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CloudName,
  api_key: process.env.ApiKey,
  api_secret: process.env.ApiSecret,
});

// ✅ File Filter (type validation BEFORE upload)
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/jpg",
    "image/webp",
    "application/pdf",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // ✅ allow
  } else {
    cb(new Error("Only images and PDF files are allowed"), false); 
  }
};

// ✅ Storage (dynamic folder based on file type)
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    const ext = file.mimetype;

    let folderName = "others";

    if (
      ext === "image/jpeg" ||
      ext === "image/png" ||
      ext === "image/jpg" ||
      ext === "image/webp"
    ) {
      folderName = "profile";
    } else if (ext === "application/pdf") {
      folderName = "resume";
    }

    return {
      folder: folderName,
      public_id: `${Date.now()}-${file.originalname.split(".")[0]}`,
      resource_type: "auto",
    };
  },
});

// ✅ Multer config
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // max 5MB
  },
});