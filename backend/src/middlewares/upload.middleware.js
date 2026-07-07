const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const env = require("../config/env");

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// Builds a multer instance that writes into backend/uploads/<folder>/ with a random
// filename (never trusts the original filename), and exposes helpers to turn the
// saved file into the relative path we persist in the DB.
function createUploader(folder) {
  const destDir = path.join(process.cwd(), env.uploadPath, folder);
  fs.mkdirSync(destDir, { recursive: true });

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, destDir),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${uuidv4()}${ext}`);
    },
  });

  const fileFilter = (req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      return cb(new Error("Only JPG, PNG, WEBP, or GIF images are allowed"));
    }
    cb(null, true);
  };

  return multer({ storage, fileFilter, limits: { fileSize: MAX_FILE_SIZE } });
}

// Relative path stored in the DB and served via express.static, e.g. /uploads/doctors/<file>.
function toRelativePath(folder, file) {
  if (!file) return null;
  return `/${env.uploadPath}/${folder}/${file.filename}`;
}

// Removes a previously uploaded file (e.g. when an image is replaced or the record is deleted).
// Silently no-ops on missing files/paths outside our own upload tree.
function deleteFile(relativePath) {
  if (!relativePath || !relativePath.startsWith(`/${env.uploadPath}/`)) return;
  const fullPath = path.join(process.cwd(), relativePath);
  fs.unlink(fullPath, () => {});
}

module.exports = { createUploader, toRelativePath, deleteFile };
