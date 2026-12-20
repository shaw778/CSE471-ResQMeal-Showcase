import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";

// Absolute path inside backend/, so uploads land in the same place no
// matter which folder the server process is started from. Note: on
// Render's free tier this disk is ephemeral - uploaded files are lost
// on every deploy/restart, so photos must be re-uploaded after a
// deploy (or moved to object storage such as Cloudinary/S3).
const backendDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const uploadDir = path.join(backendDir, "uploads", "food");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname).toLowerCase());
  },
});

// Only JPG / PNG images are accepted
const fileFilter = (req, file, cb) => {
  if (["image/jpeg", "image/png"].includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPG or PNG images are allowed"));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024, files: 5 }, // max 5 photos, 5 MB each
});

// Reads up to 5 files sent in the "photos" field
export const uploadFoodPhotos = (req, res, next) => {
  upload.array("photos", 5)(req, res, (err) => {
    if (err) return res.status(400).json({ message: err.message });
    next();
  });
};
