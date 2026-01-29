'use client'

import Link from 'next/link'
import { Plane, ArrowLeft } from 'lucide-react'

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-6 relative">
            <Link href="/register" className="absolute -left-12 text-gray-600 hover:text-gray-900 transition">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <Plane className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold">SunState Aviation</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-lg text-gray-600">Last updated: January 2026</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              By accessing and using SunState Aviation's flight training platform, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Description of Service</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              SunState Aviation provides a comprehensive flight training platform including:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>AI-powered flight scheduling system</li>
              <li>Real-time progress tracking and analytics</li>
              <li>Student-instructor communication tools</li>
              <li>Aircraft fleet management</li>
              <li>Payment processing and billing</li>
              <li>Digital document storage and management</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Responsibilities</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              As a user of our platform, you agree to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Provide accurate and complete information during registration</li>
              <li>Maintain the confidentiality of your account credentials</li>
              <li>Comply with all aviation regulations and safety protocols</li>
              <li>Respect scheduled flight times and instructor availability</li>
              <li>Provide timely payment for all training services</li>
              <li>Report any safety concerns or technical issues immediately</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Flight Training Services</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our flight training services include:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Private Pilot License (PPL) training</li>
              <li>Instrument Rating (IR) courses</li>
              <li>Commercial Pilot License (CPL) training</li>
              <li>Flight instructor certification</li>
              <li>Biennial flight reviews and currency training</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              All training is conducted by FAA-certified flight instructors and follows FAA regulations and guidelines.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Payment and Billing</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Payment terms and conditions:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>All flight training services require advance payment or pre-authorization</li>
              <li>Rates are subject to change with 30 days notice</li>
              <li>Cancellations must be made at least 24 hours in advance to avoid charges</li>
              <li>Refunds are provided according to our refund policy</li>
              <li>All payments are processed securely through our payment partners</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Safety and Liability</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Safety is our top priority. Users must:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Complete all required safety briefings and training</li>
              <li>Follow all FAA regulations and airport procedures</li>
              <li>Report any medical conditions that may affect flight safety</li>
              <li>Adhere to weather minimums and flight restrictions</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              SunState Aviation maintains comprehensive insurance coverage for all training flights and aircraft operations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Privacy and Data Protection</h2>
            <p className="text-gray-700 leading-relaxed">
              Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your personal information. We comply with all applicable data protection laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Account Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We reserve the right to terminate or suspend accounts for:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Violation of these terms of service</li>
              <li>Non-payment of services rendered</li>
              <li>Safety violations or misconduct</li>
              <li>Fraudulent activity or misrepresentation</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed">
              SunState Aviation shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of our services, including but not limited to loss of data, loss of progress, or training delays.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Changes to Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Continued use of our services constitutes acceptance of any modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For questions about these Terms of Service, please contact:
            </p>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700">
                <strong>SunState Aviation</strong><br />
                123 Aviation Way<br />
                Orlando, FL 32801<br />
                <br />
                Email: legal@sunstateaviation.com<br />
                Phone: (407) 555-0123
              </p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <Link 
            href="/register" 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
          >
            Back to Registration
          </Link>
        </div>
      </div>
    </div>
  )
}
