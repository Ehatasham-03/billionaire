import { type NextRequest, NextResponse } from "next/server"
import { connectToDatabase } from "@/lib/mongodb"
import { uploadToCloudinary } from "@/lib/cloudinary"
import { sendEmail } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()

    // Extract form fields
    const firstName = formData.get("firstName") as string
    const lastName = formData.get("lastName") as string
    const email = formData.get("email") as string
    const subject = formData.get("subject") as string
    const message = formData.get("message") as string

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
    const contactSubmission = {
      firstName,
      lastName,
      email,
      subject,
      message,
      files: uploadedFiles,
      submittedAt: new Date(),
      type: "contact",
    }

    await db.collection("submissions").insertOne(contactSubmission)

    // Send email notification
    try {
      await sendEmail({
        to: process.env.ADMIN_EMAIL || "admin@example.com",
        subject: `New Contact Form Submission: ${subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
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
        subject: "Thank you for contacting us",
        html: `
          <h2>Thank you for your message!</h2>
          <p>Dear ${firstName},</p>
          <p>We have received your message and will get back to you as soon as possible.</p>
          <p><strong>Your message:</strong></p>
          <p>${message}</p>
          <p>Best regards,<br>The FeedbackHub Team</p>
        `,
      })
    } catch (emailError) {
      console.error("Email sending error:", emailError)
    }

    return NextResponse.json({
      success: true,
      message: "Contact form submitted successfully",
    })
  } catch (error) {
    console.error("Contact form submission error:", error)
    return NextResponse.json({ success: false, message: "Failed to submit contact form" }, { status: 500 })
  }
}
