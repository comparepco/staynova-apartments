import Navigation from '@/components/Navigation'
import { Instagram, Twitter, Facebook, Youtube, Linkedin, MessageCircle, Heart, Share2, Users, Camera, MapPin } from 'lucide-react'

export default function SocialPage() {
  const socialPlatforms = [
    {
      name: 'Instagram',
      handle: '@staynova_apartments',
      followers: '125K',
      icon: <Instagram className="w-8 h-8 text-white" />,
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      description: 'Follow us for stunning property photos and travel inspiration',
      link: 'https://instagram.com/staynova_apartments'
    },
    {
      name: 'Twitter',
      handle: '@staynova_apts',
      followers: '89K',
      icon: <Twitter className="w-8 h-8 text-white" />,
      color: 'bg-blue-500',
      description: 'Get real-time updates and travel tips',
      link: 'https://twitter.com/staynova_apts'
    },
    {
      name: 'Facebook',
      handle: 'STAYNOVA-APARTMENTS',
      followers: '156K',
      icon: <Facebook className="w-8 h-8 text-white" />,
      color: 'bg-blue-600',
      description: 'Join our community and share your experiences',
      link: 'https://facebook.com/staynovaapartments'
    },
    {
      name: 'YouTube',
      handle: 'STAYNOVA Apartments',
      followers: '45K',
      icon: <Youtube className="w-8 h-8 text-white" />,
      color: 'bg-red-600',
      description: 'Watch property tours and travel guides',
      link: 'https://youtube.com/staynovaapartments'
    },
    {
      name: 'LinkedIn',
      handle: 'STAYNOVA-APARTMENTS',
      followers: '23K',
      icon: <Linkedin className="w-8 h-8 text-white" />,
      color: 'bg-blue-700',
      description: 'Connect with us professionally',
      link: 'https://linkedin.com/company/staynova-apartments'
    }
  ]

  const recentPosts = [
    {
      platform: 'Instagram',
      content: 'Sunset views from our luxury penthouse in Miami 🌅 #TravelTuesday #MiamiViews',
      image: '/api/placeholder/400/300',
      likes: 1247,
      comments: 89,
      date: '2 hours ago'
    },
    {
      platform: 'Twitter',
      content: 'Pro tip: Always check the neighborhood walkability score before booking! 🚶‍♀️ #TravelTips',
      image: null,
      likes: 234,
      comments: 45,
      date: '4 hours ago'
    },
    {
      platform: 'Facebook',
      content: 'Our community of hosts has grown to over 10,000 properties worldwide! 🎉 Thank you for being part of our journey.',
      image: '/api/placeholder/400/300',
      likes: 567,
      comments: 123,
      date: '1 day ago'
    }
  ]

  const socialStats = [
    { number: '438K', label: 'Total Followers', description: 'Across all platforms' },
    { number: '2.3M', label: 'Monthly Reach', description: 'People we connect with' },
    { number: '4.8/5', label: 'Engagement Rate', description: 'Community interaction' },
    { number: '24/7', label: 'Active Community', description: 'Always connected' }
  ]

  const communityFeatures = [
    {
      icon: <Users className="w-8 h-8 text-white" />,
      title: 'Community Groups',
      description: 'Join location-based groups to connect with fellow travelers and locals.'
    },
    {
      icon: <Camera className="w-8 h-8 text-white" />,
      title: 'Photo Contests',
      description: 'Share your best travel photos and win amazing prizes.'
    },
    {
      icon: <MapPin className="w-8 h-8 text-white" />,
      title: 'Local Guides',
      description: 'Get insider tips from our community of local experts.'
    },
    {
      icon: <Heart className="w-8 h-8 text-white" />,
      title: 'Travel Stories',
      description: 'Read and share inspiring travel experiences from our community.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
              Connect With Us
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Join our vibrant community of travelers, hosts, and apartment enthusiasts 
              across all social media platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Social Platforms */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Follow Us Everywhere
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay connected with us across all major social media platforms for 
              the latest updates, travel tips, and community content.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {socialPlatforms.map((platform, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mr-4 ${platform.color}`}>
                    {platform.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-black">{platform.name}</h3>
                    <p className="text-gray-600">{platform.handle}</p>
                    <p className="text-sm text-gray-500">{platform.followers} followers</p>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6">{platform.description}</p>
                
                <a
                  href={platform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors text-center block"
                >
                  Follow Us
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Stats */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Our Social Impact
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We're proud of the vibrant community we've built across all platforms.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {socialStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg">
                <div className="text-4xl font-bold text-black mb-2">{stat.number}</div>
                <div className="text-xl font-semibold text-black mb-2">{stat.label}</div>
                <div className="text-gray-600">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Latest from Our Socials
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              See what we've been sharing with our community across all platforms.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                      {post.platform}
                    </span>
                    <span className="text-sm text-gray-500">{post.date}</span>
                  </div>
                  
                  {post.image && (
                    <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                  )}
                  
                  <p className="text-gray-600 mb-4">{post.content}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Heart className="w-4 h-4 mr-1" />
                        {post.likes}
                      </span>
                      <span className="flex items-center">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        {post.comments}
                      </span>
                    </div>
                    <button className="flex items-center text-gray-500 hover:text-black transition-colors">
                      <Share2 className="w-4 h-4 mr-1" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Features */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Join Our Community
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Be part of something bigger. Our social media community offers unique 
              features and experiences you won't find anywhere else.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {communityFeatures.map((feature, index) => (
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

      {/* Social Media Guidelines */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Community Guidelines
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Help us maintain a positive and welcoming community for everyone.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-black mb-4">Do's</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Share your travel experiences and tips
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Be respectful and kind to others
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Use appropriate hashtags and mentions
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Report inappropriate content
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-black mb-4">Don'ts</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Spam or post irrelevant content
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Harass or bully other community members
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Share false or misleading information
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-2">✗</span>
                    Violate platform terms of service
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Connect?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join our community today and be part of the conversation. Follow us, 
            engage with our content, and connect with fellow travelers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://instagram.com/staynova_apartments" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Follow on Instagram
            </a>
            <a 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
