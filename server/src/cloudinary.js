import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

// reads CLOUDINARY_URL from the environment
cloudinary.config({ secure: true });

export function saveImage(file, folder = "portfolio") {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder, resource_type: "image" }, (err, result) =>
      err ? reject(err) : resolve(result.secure_url)
    );
    stream.end(file.buffer);
  });
}

export async function deleteImage(url) {
  try {
    if (!url || !url.includes("res.cloudinary.com")) return;
    const m = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[a-z0-9]+$/i);
    if (m) await cloudinary.uploader.destroy(m[1]);
  } catch {
    /* ignore */
  }
}