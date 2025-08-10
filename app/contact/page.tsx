import ContactForm from "@/components/contact-form"

export default function ContactPage() {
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
              <a href="/feedback" className="text-gray-600 hover:text-indigo-600">
                Feedback
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-8">Contact Us</h1>
            <p className="text-gray-600 text-center mb-12">
              Have a question or need assistance? We'd love to hear from you. Send us a message and we'll respond as
              soon as possible.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
