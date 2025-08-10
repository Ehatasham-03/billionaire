import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Mail, Upload, Database } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="text-2xl font-bold text-indigo-600">FeedbackHub</div>
            <div className="space-x-4">
              <Link href="/contact">
                <Button variant="ghost">Contact</Button>
              </Link>
              <Link href="/feedback">
                <Button variant="ghost">Feedback</Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Welcome to FeedbackHub</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Your one-stop solution for collecting feedback and managing contact inquiries. Built with Next.js, MongoDB,
            and Cloudinary integration.
          </p>
          <div className="space-x-4">
            <Link href="/contact">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                Get in Touch
              </Button>
            </Link>
            <Link href="/feedback">
              <Button size="lg" variant="outline">
                Share Feedback
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardHeader>
                <MessageSquare className="h-10 w-10 text-indigo-600 mb-2" />
                <CardTitle>Feedback System</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Collect valuable feedback from users with our intuitive feedback form.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Mail className="h-10 w-10 text-indigo-600 mb-2" />
                <CardTitle>Contact Management</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Handle contact inquiries efficiently with automatic email notifications.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Upload className="h-10 w-10 text-indigo-600 mb-2" />
                <CardTitle>Media Upload</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Upload photos and videos seamlessly with Cloudinary integration.</CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Database className="h-10 w-10 text-indigo-600 mb-2" />
                <CardTitle>Data Storage</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Secure data storage with MongoDB for all your submissions.</CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 FeedbackHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
