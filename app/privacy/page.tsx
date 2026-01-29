'use client'

import Link from 'next/link'
import { Plane, ArrowLeft } from 'lucide-react'

export default function PrivacyPolicyPage() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-lg text-gray-600">Last updated: January 2026</p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-700 leading-relaxed">
              SunState Aviation is committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our flight training platform and services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Information We Collect</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We collect several types of information to provide and improve our services:
            </p>
            
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Personal Information</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
              <li>Full name, address, and contact information</li>
              <li>Email address and phone number</li>
              <li>Date of birth and government-issued ID</li>
              <li>Medical certificate information</li>
              <li>Payment and billing information</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">Training Information</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
              <li>Flight hours and training progress</li>
              <li>FAA certificates and ratings</li>
              <li>Training records and evaluations</li>
              <li>Scheduled flights and instructor assignments</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">Technical Information</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>IP address and device information</li>
              <li>Browser type and usage patterns</li>
              <li>Cookies and tracking technologies</li>
              <li>System logs and error reports</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use your information to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>Provide flight training services and scheduling</li>
              <li>Process payments and manage billing</li>
              <li>Track training progress and generate reports</li>
              <li>Communicate important updates and notifications</li>
              <li>Comply with FAA regulations and requirements</li>
              <li>Improve our services and user experience</li>
              <li>Ensure safety and security of operations</li>
              <li>Respond to inquiries and provide customer support</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Information Sharing</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We may share your information in the following circumstances:
            </p>
            
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Authorized Sharing</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
              <li>FAA and other aviation authorities for regulatory compliance</li>
              <li>Flight instructors assigned to your training</li>
              <li>Payment processors for transaction processing</li>
              <li>Insurance providers for coverage verification</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-800 mb-2">Legal Requirements</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
              <li>When required by law or legal process</li>
              <li>To protect our rights, property, or safety</li>
              <li>In emergency situations affecting safety</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Data Security</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We implement robust security measures to protect your information:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
              <li>End-to-end encryption for sensitive data</li>
              <li>Secure servers with firewalls and access controls</li>
              <li>Regular security audits and vulnerability assessments</li>
              <li>Employee training on data protection practices</li>
              <li>Compliance with industry security standards</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Cookies and Tracking</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We use cookies and similar technologies to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
              <li>Remember your preferences and login status</li>
              <li>Analyze website usage and improve performance</li>
              <li>Provide personalized content and recommendations</li>
              <li>Track marketing campaign effectiveness</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              You can control cookie settings through your browser preferences.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Data Retention</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We retain your information for different periods depending on the type:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
              <li><strong>Training Records:</strong> Retained indefinitely as required by FAA regulations</li>
              <li><strong>Financial Records:</strong> Retained for 7 years as required by tax laws</li>
              <li><strong>Account Information:</strong> Retained until account closure plus 3 years</li>
              <li><strong>Marketing Data:</strong> Retained for 2 years of inactivity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Your Rights</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
              <li>Access and review your personal information</li>
              <li>Correct inaccurate or incomplete information</li>
              <li>Request deletion of non-essential information</li>
              <li>Opt-out of marketing communications</li>
              <li>Export your data in a portable format</li>
              <li>Restrict processing of sensitive information</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              To exercise these rights, contact our privacy officer using the information below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Children's Privacy</h2>
            <p className="text-gray-700 leading-relaxed">
              Our services are not intended for individuals under 18 years of age. We do not knowingly collect personal information from minors. If we become aware that we have collected information from a minor, we will take steps to delete such information immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. International Data Transfers</h2>
            <p className="text-gray-700 leading-relaxed">
              Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place for international data transfers in compliance with applicable data protection laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Changes to This Policy</h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on our website and updating the "Last updated" date. Continued use of our services constitutes acceptance of any changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have questions about this Privacy Policy or want to exercise your rights, please contact our Privacy Officer:
            </p>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-700">
                <strong>Privacy Officer</strong><br />
                SunState Aviation<br />
                123 Aviation Way<br />
                Orlando, FL 32801<br />
                <br />
                Email: privacy@sunstateaviation.com<br />
                Phone: (407) 555-0124<br />
                <br />
                Response time: Within 30 days of receipt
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
