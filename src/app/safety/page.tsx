import Navigation from '@/components/Navigation'
import { Shield, CheckCircle, AlertTriangle, Phone, Mail, Users, Lock, Eye, Heart } from 'lucide-react'

export default function SafetyPage() {
  const safetyFeatures = [
    {
      icon: <Shield className="w-8 h-8 text-white" />,
      title: 'Verified Properties',
      description: 'Every property is thoroughly inspected and verified before being listed on our platform.'
    },
    {
      icon: <Users className="w-8 h-8 text-white" />,
      title: 'Background Checks',
      description: 'All hosts undergo comprehensive background checks and identity verification.'
    },
    {
      icon: <Lock className="w-8 h-8 text-white" />,
      title: 'Secure Payments',
      description: 'Your payment information is encrypted and processed through secure, industry-standard systems.'
    },
    {
      icon: <Eye className="w-8 h-8 text-white" />,
      title: '24/7 Monitoring',
      description: 'Our platform is monitored around the clock to ensure safety and security.'
    }
  ]

  const safetyTips = [
    {
      title: 'Before You Book',
      tips: [
        'Read property descriptions and reviews carefully',
        'Verify the property location and amenities',
        'Check the host\'s profile and verification status',
        'Review cancellation and refund policies'
      ]
    },
    {
      title: 'During Your Stay',
      tips: [
        'Keep your booking confirmation handy',
        'Report any issues immediately to our support team',
        'Follow the property rules and guidelines',
        'Keep emergency contact information accessible'
      ]
    },
    {
      title: 'Emergency Situations',
      tips: [
        'Contact local emergency services (911) for immediate threats',
        'Reach out to our 24/7 support team',
        'Document any incidents with photos or videos',
        'Follow up with our safety team for resolution'
      ]
    }
  ]

  const safetyStats = [
    { number: '99.8%', label: 'Safety Rating', description: 'Based on guest reviews and safety reports' },
    { number: '24/7', label: 'Support', description: 'Round-the-clock safety monitoring and assistance' },
    { number: '100%', label: 'Verified', description: 'All properties and hosts are thoroughly verified' },
    { number: '<1%', label: 'Incident Rate', description: 'Extremely low rate of safety-related incidents' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
              Safety & Security
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your safety is our top priority. We've implemented comprehensive measures 
              to ensure secure and comfortable stays for all our guests.
            </p>
          </div>
        </div>
      </section>

      {/* Safety Features */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Our Safety Features
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We've built multiple layers of protection to keep you safe and secure.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {safetyFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-black mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Stats */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Safety by the Numbers
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our commitment to safety is reflected in our track record and statistics.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {safetyStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg">
                <div className="text-4xl font-bold text-black mb-2">{stat.number}</div>
                <div className="text-xl font-semibold text-black mb-2">{stat.label}</div>
                <div className="text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Safety Tips for Guests
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Follow these guidelines to ensure a safe and enjoyable stay.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {safetyTips.map((section, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <h3 className="text-2xl font-semibold text-black mb-6">{section.title}</h3>
                <ul className="space-y-4">
                  {section.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Emergency Contacts
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              In case of emergency, here are the contacts you need to know.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-4">Emergency Services</h3>
              <p className="text-2xl font-bold text-black mb-2">911</p>
              <p className="text-gray-600">
                For immediate threats to life or property
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-4">STAYNOVA Support</h3>
              <p className="text-2xl font-bold text-black mb-2">+1 (555) 012-3456</p>
              <p className="text-gray-600">
                24/7 support for booking-related issues
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-4">Safety Team</h3>
              <p className="text-lg font-bold text-black mb-2">safety@staynova-apartments.com</p>
              <p className="text-gray-600">
                For safety concerns and incident reports
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Commitment */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Our Safety Commitment
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                We take safety seriously and continuously work to improve our platform 
                and processes. Our safety team regularly reviews and updates our 
                policies based on industry best practices and user feedback.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                If you ever feel unsafe or encounter any issues, please don't hesitate 
                to contact our support team immediately. We're here to help.
              </p>
              <div className="flex items-center space-x-4">
                <Heart className="w-8 h-8 text-red-500" />
                <span className="text-lg font-semibold text-black">Your safety is our priority</span>
              </div>
            </div>
            
            <div className="bg-gray-100 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-black mb-6">Safety Resources</h3>
              <div className="space-y-4">
                <a href="/help" className="flex items-center justify-between p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-black">Safety Guidelines</span>
                  <span className="text-gray-400">→</span>
                </a>
                <a href="/help" className="flex items-center justify-between p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-black">Incident Reporting</span>
                  <span className="text-gray-400">→</span>
                </a>
                <a href="/help" className="flex items-center justify-between p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-black">Emergency Procedures</span>
                  <span className="text-gray-400">→</span>
                </a>
                <a href="/contact" className="flex items-center justify-between p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors">
                  <span className="font-medium text-black">Contact Safety Team</span>
                  <span className="text-gray-400">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Questions About Safety?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Our safety team is available 24/7 to address any concerns or questions you may have.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:safety@staynova-apartments.com" 
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Safety Team
            </a>
            <a 
              href="/help" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors"
            >
              View Safety Guidelines
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
