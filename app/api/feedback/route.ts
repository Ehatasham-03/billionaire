import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { uploadToCloudinary } from "@/lib/cloudinary"
import { sendEmail } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    // Extract form fields
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const category = formData.get("category") as string
    const feedback = formData.get("feedback") as string
    const rating = Number.parseInt(formData.get("rating") as string) || 0

    // Handle file uploads
    const uploadedFiles = []
    const fileEntries = Array.from(formData.entries()).filter(([key]) => key.startsWith("file_"))

    for (const [, file] of fileEntries) {
      if (file instanceof File && file.size > 0) {
        try {
          const uploadResult = await uploadToCloudinary(file)
          uploadedFiles.push({
            url: uploadResult.secure_url,
            publicId: uploadResult.public_id,
            resourceType: uploadResult.resource_type,
            originalName: file.name,
          })
        } catch (uploadError) {
          console.error("File upload error:", uploadError)
        }
      }
    }

    // Save to MongoDB
    const { db } = await connectToDatabase()
    const feedbackSubmission = {
      name,
      email,
      category,
      feedback,
      rating,
      files: uploadedFiles,
      submittedAt: new Date(),
      type: "feedback",
    }

    await db.collection("submissions").insertOne(feedbackSubmission)

    // Send email notification
    try {
      await sendEmail({
        to: process.env.ADMIN_EMAIL || "admin@example.com",
        subject: `New Feedback Submission: ${category}`,
        html: `
          <h2>New Feedback Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Category:</strong> ${category}</p>
          <p><strong>Rating:</strong> ${rating}/5 stars</p>
          <p><strong>Feedback:</strong></p>
          <p>${feedback}</p>
          ${
            uploadedFiles.length > 0
              ? `
            <p><strong>Attachments:</strong></p>
            <ul>
              ${uploadedFiles.map((file) => `<li><a href="${file.url}">${file.originalName}</a></li>`).join("")}
            </ul>
          `
              : ""
          }
          <p><strong>Submitted at:</strong> ${new Date().toLocaleString()}</p>
        `,
      })

      // Send confirmation email to user
      await sendEmail({
        to: email,
        subject: "Thank you for your feedback",
        html: `
          <h2>Thank you for your feedback!</h2>
          <p>Dear ${name},</p>
          <p>We appreciate you taking the time to share your feedback with us.</p>
          <p><strong>Your feedback:</strong></p>
          <p>${feedback}</p>
          <p>Your input helps us improve our services.</p>
          <p>Best regards,<br>The FeedbackHub Team</p>
        `,
      })
    } catch (emailError) {
      console.error("Email sending error:", emailError)
    }

    return NextResponse.json({
      success: true,
      message: "Feedback submitted successfully",
    })
  } catch (error) {
    console.error("Feedback submission error:", error)
    return NextResponse.json({ success: false, message: "Failed to submit feedback" }, { status: 500 })
  }
}
