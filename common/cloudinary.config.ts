// common/cloudinary.config.ts

export const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/upload`;

export const CLOUDINARY_UPLOAD_PRESET =
  process.env.CLOUDINARY_UPLOAD_PRESET || "";

export const CLOUDINARY_FOLDER = process.env.CLOUDINARY_FOLDER || ""; // Optional default fallback
