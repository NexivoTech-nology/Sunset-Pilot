import Link from 'next/link'
import { Plane, ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm fixed w-full z-10">
        <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Plane className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold">SunState Aviation</span>
          </div>
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            <ArrowLeft className="h-5 w-5 inline mr-2" />
            Back to Home
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
            
            <div className="prose max-w-none">
              <p className="text-gray-600 mb-6">
                Last updated: {new Date().toLocaleDateString()}
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Information We Collect</h2>
              <p className="text-gray-600 mb-4">
                At SunState Aviation, we collect information you provide directly to us, such as when you:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-6">
                <li>Create an account or register for our services</li>
                <li>Schedule a discovery flight or training session</li>
                <li>Contact us for information or support</li>
                <li>Subscribe to our newsletter or marketing communications</li>
                <li>Apply for enrollment in our flight training programs</li>
              </ul>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Types of Information Collected</h2>
              <div className="space-y-4 mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Personal Information</h3>
                  <p className="text-gray-600">
                    Name, email address, phone number, mailing address, date of birth, and government-issued identification numbers as required for aviation certification.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Training Information</h3>
                  <p className="text-gray-600">
                    Flight hours, training progress, certification status, medical certificate information, and instructor evaluations.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Payment Information</h3>
                  <p className="text-gray-600">
                    Credit card details, billing address, and payment history. Payment information is processed securely through third-party payment processors.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Technical Information</h3>
                  <p className="text-gray-600">
                    IP address, browser type, device information, and usage data to improve our services and website functionality.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">How We Use Your Information</h2>
              <p className="text-gray-600 mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 text-gray-600 mb-6">
                <li>Provide flight training services and schedule lessons</li>
                <li>Process payments and manage billing</li>
                <li>Communicate with you about your training progress</li>
                <li>Comply with aviation regulations and certification requirements</li>
                <li>Improve our services and develop new offerings</li>
                <li>Send you important updates and marketing communications</li>
                <li>Respond to your questions and provide customer support</li>
              </ul>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Information Sharing</h2>
              <p className="text-gray-600 mb-4">
                We may share your information with:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-6">
                <li><strong>Aviation Authorities:</strong> As required by FAA regulations and certification requirements</li>
                <li><strong>Payment Processors:</strong> To process payments and manage billing</li>
                <li><strong>Instructors and Staff:</strong> To provide training services and support</li>
                <li><strong>Service Providers:</strong> Third-party services that help us operate our business</li>
                <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
              </ul>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Data Security</h2>
              <p className="text-gray-600 mb-6">
                We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Your Rights</h2>
              <p className="text-gray-600 mb-4">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 text-gray-600 mb-6">
                <li>Access and update your personal information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt-out of marketing communications</li>
                <li>Request a copy of your data</li>
                <li>Restrict processing of your information</li>
              </ul>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Cookies and Tracking</h2>
              <p className="text-gray-600 mb-6">
                We use cookies and similar tracking technologies to improve your experience on our website. You can control cookie settings through your browser preferences.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Children's Privacy</h2>
              <p className="text-gray-600 mb-6">
                Our services are not intended for children under 18. We do not knowingly collect personal information from children under 18 without parental consent.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Changes to This Policy</h2>
              <p className="text-gray-600 mb-6">
                We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contact Us</h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>Email:</strong> privacy@sunstateaviation.com<br />
                  <strong>Phone:</strong> (555) 123-4567<br />
                  <strong>Address:</strong> SunState Aviation<br />
                  123 Aviation Way<br />
                  Kissimmee, FL 34741
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
