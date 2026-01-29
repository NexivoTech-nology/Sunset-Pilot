import Link from 'next/link'
import { Plane, ArrowLeft } from 'lucide-react'

export default function TermsOfService() {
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
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Service</h1>
            
            <div className="prose max-w-none">
              <p className="text-gray-600 mb-6">
                Last updated: {new Date().toLocaleDateString()}
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Agreement to Terms</h2>
              <p className="text-gray-600 mb-6">
                By accessing and using SunState Aviation's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Description of Service</h2>
              <p className="text-gray-600 mb-6">
                SunState Aviation provides flight training services including but not limited to: private pilot training, instrument rating, commercial pilot certification, discovery flights, and related aviation education services.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Student Requirements</h2>
              <div className="space-y-4 mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Age Requirements</h3>
                  <p className="text-gray-600">
                    Students must be at least 16 years old to solo and 17 years old to obtain a private pilot certificate. Discovery flight participants must be at least 14 years old with parental consent.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Medical Certificate</h3>
                  <p className="text-gray-600">
                    Students must obtain and maintain a valid FAA medical certificate appropriate for their intended training and certification level.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Language Proficiency</h3>
                  <p className="text-gray-600">
                    Students must demonstrate English language proficiency as required by FAA regulations for aviation communication.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Payment Terms</h2>
              <div className="space-y-4 mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Fee Structure</h3>
                  <p className="text-gray-600">
                    All fees are published in our current rate schedule and are subject to change. Rates include aircraft rental, instructor fees, and applicable taxes.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Payment Methods</h3>
                  <p className="text-gray-600">
                    We accept credit cards, debit cards, and certified checks. All payments must be made in U.S. currency.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Refund Policy</h3>
                  <p className="text-gray-600">
                    Refunds are provided for cancellations made at least 24 hours in advance. No-shows or cancellations within 24 hours are non-refundable.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Scheduling and Cancellations</h2>
              <ul className="list-disc pl-6 text-gray-600 mb-6">
                <li>All flight lessons must be scheduled through our online portal or by phone</li>
                <li>Cancellations must be made at least 24 hours before the scheduled time</li>
                <li>Late cancellations and no-shows will be charged the full lesson fee</li>
                <li>Weather-related cancellations will be rescheduled at no additional cost</li>
                <li>SunState Aviation reserves the right to cancel lessons for safety reasons</li>
              </ul>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Student Responsibilities</h2>
              <p className="text-gray-600 mb-4">Students are responsible for:</p>
              <ul className="list-disc pl-6 text-gray-600 mb-6">
                <li>Arriving on time for scheduled lessons</li>
                <li>Being physically and mentally fit to fly</li>
                <li>Completing required ground school and study materials</li>
                <li>Maintaining valid medical certificates and documentation</li>
                <li>Following all FAA regulations and safety procedures</li>
                <li>Respecting aircraft, equipment, and facilities</li>
              </ul>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Safety and Liability</h2>
              <p className="text-gray-600 mb-6">
                Aviation involves inherent risks. Students must acknowledge and assume these risks. SunState Aviation maintains comprehensive insurance coverage, but students are encouraged to obtain personal aviation insurance.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Code of Conduct</h2>
              <p className="text-gray-600 mb-4">Students must maintain professional conduct including:</p>
              <ul className="list-disc pl-6 text-gray-600 mb-6">
                <li>Respect for instructors, staff, and fellow students</li>
                <li>Sober and drug-free operation of aircraft</li>
                <li>Compliance with all aviation regulations</li>
                <li>Proper use of school facilities and equipment</li>
                <li>Professional communication at all times</li>
              </ul>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Termination of Service</h2>
              <p className="text-gray-600 mb-6">
                SunState Aviation reserves the right to terminate training services for students who violate safety procedures, fail to comply with regulations, or engage in misconduct. Refunds will be provided on a pro-rated basis for unused services.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Intellectual Property</h2>
              <p className="text-gray-600 mb-6">
                All training materials, course content, and proprietary information remain the property of SunState Aviation and may not be reproduced or distributed without written permission.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
              <p className="text-gray-600 mb-6">
                To the fullest extent permitted by law, SunState Aviation shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use of our services.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Governing Law</h2>
              <p className="text-gray-600 mb-6">
                These terms shall be governed by and construed in accordance with the laws of the State of Florida, without regard to its conflict of law provisions.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Changes to Terms</h2>
              <p className="text-gray-600 mb-6">
                We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of our services constitutes acceptance of any changes.
              </p>

              <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Contact Information</h2>
              <p className="text-gray-600 mb-4">
                For questions about these Terms of Service, please contact:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>Email:</strong> legal@sunstateaviation.com<br />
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
