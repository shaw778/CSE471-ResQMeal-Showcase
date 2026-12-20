import crypto from "crypto";
import fs from "fs/promises";

// Optional permanent photo storage. When CLOUDINARY_CLOUD_NAME,
// CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET are set, food photos are
// uploaded to Cloudinary and the listing stores the returned https URL,
// so photos survive Render deploys/restarts (local disk there is
// ephemeral). Without those env vars this returns null and the caller
// keeps the local /uploads path, exactly as before.
export const uploadPhotoToCloudinary = async (file) => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) return null;

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = "resqmeal/food";
  const signature = crypto
    .createHash("sha1")
    .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");

  const body = new FormData();
  const data = await fs.readFile(file.path);
  body.append("file", new Blob([data], { type: file.mimetype }), file.filename);
  body.append("api_key", apiKey);
  body.append("timestamp", String(timestamp));
  body.append("folder", folder);
  body.append("signature", signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body, signal: AbortSignal.timeout(20_000) },
  );
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.secure_url) {
    throw new Error(result?.error?.message || `Cloudinary upload failed (${response.status})`);
  }
  return result.secure_url;
};
