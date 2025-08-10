import { v2 as cloudinary } from "cloudinary"

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export async function uploadToCloudinary(file: File) {
  try {
    // Convert File to buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Determine resource type based on file type
    const resourceType = file.type.startsWith("video/") ? "video" : "image"

    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: resourceType,
            folder: "feedbackhub", // Optional: organize uploads in folders
            transformation:
              resourceType === "image"
                ? [{ width: 1000, height: 1000, crop: "limit" }, { quality: "auto" }]
                : undefined,
          },
          (error, result) => {
            if (error) {
              reject(error)
            } else {
              resolve(result)
            }
          },
        )
        .end(buffer)
    })
  } catch (error) {
    console.error("Cloudinary upload error:", error)
    throw error
  }
}

export default cloudinary
