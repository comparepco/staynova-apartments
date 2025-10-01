import Navigation from '@/components/Navigation'
import { FileText, Calendar, Shield, AlertTriangle } from 'lucide-react'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Please read these terms carefully before using our platform. 
              By using STAYNOVA-APARTMENTS, you agree to be bound by these terms.
            </p>
            <div className="flex items-center justify-center mt-6 text-sm text-gray-500">
              <Calendar className="w-4 h-4 mr-2" />
              Last updated: December 2024
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Introduction */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">1. Introduction</h2>
              <p className="text-gray-600 mb-4">
                Welcome to STAYNOVA-APARTMENTS ("we," "our," or "us"). These Terms of Service 
                ("Terms") govern your use of our website, mobile applications, and services 
                (collectively, the "Platform").
              </p>
              <p className="text-gray-600">
                By accessing or using our Platform, you agree to be bound by these Terms. 
                If you do not agree to these Terms, please do not use our Platform.
              </p>
            </div>

            {/* Acceptance of Terms */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">2. Acceptance of Terms</h2>
              <p className="text-gray-600 mb-4">
                By creating an account, making a booking, or using our services, you 
                acknowledge that you have read, understood, and agree to be bound by these Terms.
              </p>
              <p className="text-gray-600">
                These Terms constitute a legally binding agreement between you and STAYNOVA-APARTMENTS.
              </p>
            </div>

            {/* User Accounts */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">3. User Accounts</h2>
              <p className="text-gray-600 mb-4">
                To use certain features of our Platform, you must create an account. You are 
                responsible for:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                <li>Providing accurate and complete information</li>
                <li>Maintaining the security of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use</li>
              </ul>
              <p className="text-gray-600">
                You must be at least 18 years old to create an account and use our services.
              </p>
            </div>

            {/* Booking and Payments */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">4. Booking and Payments</h2>
              <h3 className="text-xl font-semibold text-black mb-4">4.1 Booking Process</h3>
              <p className="text-gray-600 mb-4">
                When you book a property through our Platform, you are entering into a direct 
                agreement with the property owner or host. STAYNOVA-APARTMENTS facilitates this 
                transaction but is not a party to the rental agreement.
              </p>
              
              <h3 className="text-xl font-semibold text-black mb-4">4.2 Payment Terms</h3>
              <p className="text-gray-600 mb-4">
                All payments are processed securely through our payment partners. You agree to:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                <li>Pay all applicable fees and taxes</li>
                <li>Provide accurate payment information</li>
                <li>Authorize charges for your bookings</li>
                <li>Accept our refund and cancellation policies</li>
              </ul>
            </div>

            {/* Cancellation and Refunds */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">5. Cancellation and Refunds</h2>
              <p className="text-gray-600 mb-4">
                Cancellation policies vary by property and are clearly displayed during the 
                booking process. Our standard policies include:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                <li>Free cancellation within 24 hours of booking</li>
                <li>Partial refunds based on the property's cancellation policy</li>
                <li>No refunds for no-shows or early departures</li>
                <li>Refunds processed within 5-10 business days</li>
              </ul>
            </div>

            {/* User Conduct */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">6. User Conduct</h2>
              <p className="text-gray-600 mb-4">
                You agree not to use our Platform for any unlawful or prohibited activities, including:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                <li>Violating any applicable laws or regulations</li>
                <li>Infringing on intellectual property rights</li>
                <li>Transmitting harmful or malicious code</li>
                <li>Harassing or threatening other users</li>
                <li>Providing false or misleading information</li>
                <li>Attempting to gain unauthorized access to our systems</li>
              </ul>
            </div>

            {/* Privacy */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">7. Privacy</h2>
              <p className="text-gray-600 mb-4">
                Your privacy is important to us. Our Privacy Policy explains how we collect, 
                use, and protect your information when you use our Platform.
              </p>
              <p className="text-gray-600">
                By using our Platform, you consent to the collection and use of your information 
                as described in our Privacy Policy.
              </p>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">8. Limitation of Liability</h2>
              <p className="text-gray-600 mb-4">
                STAYNOVA-APARTMENTS acts as an intermediary between guests and hosts. We are not 
                responsible for:
              </p>
              <ul className="list-disc list-inside text-gray-600 mb-4 space-y-2">
                <li>The condition or safety of properties</li>
                <li>Disputes between guests and hosts</li>
                <li>Loss or damage to personal property</li>
                <li>Injuries or accidents during stays</li>
                <li>Changes to property availability or pricing</li>
              </ul>
              <p className="text-gray-600">
                Our liability is limited to the amount you paid for the booking service.
              </p>
            </div>

            {/* Modifications */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">9. Modifications to Terms</h2>
              <p className="text-gray-600 mb-4">
                We reserve the right to modify these Terms at any time. We will notify users 
                of significant changes through email or platform notifications.
              </p>
              <p className="text-gray-600">
                Continued use of our Platform after changes constitutes acceptance of the 
                modified Terms.
              </p>
            </div>

            {/* Termination */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">10. Termination</h2>
              <p className="text-gray-600 mb-4">
                We may suspend or terminate your account if you violate these Terms or engage 
                in fraudulent or harmful activities.
              </p>
              <p className="text-gray-600">
                You may terminate your account at any time by contacting our support team.
              </p>
            </div>

            {/* Governing Law */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">11. Governing Law</h2>
              <p className="text-gray-600">
                These Terms are governed by the laws of the State of New York, without regard 
                to conflict of law principles. Any disputes will be resolved in the courts 
                of New York.
              </p>
            </div>

            {/* Contact Information */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-black mb-6">12. Contact Information</h2>
              <p className="text-gray-600 mb-4">
                If you have questions about these Terms, please contact us:
              </p>
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="text-gray-600 mb-2">
                  <strong>Email:</strong> legal@staynova-apartments.com
                </p>
                <p className="text-gray-600 mb-2">
                  <strong>Phone:</strong> +1 (555) 012-3456
                </p>
                <p className="text-gray-600">
                  <strong>Address:</strong> 123 Business District, New York, NY 10001
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-16 md:py-24 bg-yellow-50 border-t border-yellow-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="w-8 h-8 text-yellow-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-black mb-4">Important Notice</h3>
              <p className="text-gray-600 mb-4">
                These Terms of Service are a legal document. We recommend that you read them 
                carefully and consult with legal counsel if you have any questions.
              </p>
              <p className="text-gray-600">
                By using our Platform, you acknowledge that you have read and understood these 
                Terms and agree to be bound by them.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Questions About These Terms?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Our legal team is available to help clarify any questions you may have about our Terms of Service.
          </p>
          <a 
            href="mailto:legal@staynova-apartments.com" 
            className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Legal Team
          </a>
        </div>
      </section>
    </div>
  )
}
