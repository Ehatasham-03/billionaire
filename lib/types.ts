export interface ContactSubmission {
  _id?: string
  firstName: string
  lastName: string
  email: string
  subject: string
  message: string
  files: UploadedFile[]
  submittedAt: Date
  type: "contact"
}

export interface FeedbackSubmission {
  _id?: string
  name: string
  email: string
  category: string
  feedback: string
  rating: number
  files: UploadedFile[]
  submittedAt: Date
  type: "feedback"
}

export interface UploadedFile {
  url: string
  publicId: string
  resourceType: "image" | "video"
  originalName: string
}

export type Submission = ContactSubmission | FeedbackSubmission
