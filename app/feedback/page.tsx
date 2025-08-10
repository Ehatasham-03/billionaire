import FeedbackForm from "@/components/feedback-form"

export default function FeedbackPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="text-2xl font-bold text-indigo-600">
              <a href="/">FeedbackHub</a>
            </div>
            <div className="space-x-4">
              <a href="/" className="text-gray-600 hover:text-indigo-600">
                Home
              </a>
              <a href="/contact" className="text-gray-600 hover:text-indigo-600">
                Contact
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Feedback Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-8">Share Your Feedback</h1>
            <p className="text-gray-600 text-center mb-12">
              Your feedback helps us improve our services. Please share your thoughts, suggestions, or experiences with
              us.
            </p>
            <FeedbackForm />
          </div>
        </div>
      </section>
    </div>
  )
}
