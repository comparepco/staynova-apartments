import Navigation from '@/components/Navigation'
import { Calendar, Clock, User, ArrowRight, Search, Filter, TrendingUp, Star, Heart } from 'lucide-react'

export default function BlogPage() {
  const featuredPost = {
    title: 'The Ultimate Guide to Apartment Hunting in New York City',
    excerpt: 'Discover the best neighborhoods, insider tips, and hidden gems for finding your perfect apartment in the Big Apple.',
    author: 'Sarah Johnson',
    date: 'December 20, 2024',
    readTime: '8 min read',
    category: 'Travel Guide',
    image: '/api/placeholder/800/400',
    featured: true
  }

  const blogPosts = [
    {
      title: '10 Essential Items Every Traveler Should Pack',
      excerpt: 'Make your apartment stay comfortable with these must-have items for any trip.',
      author: 'Michael Chen',
      date: 'December 18, 2024',
      readTime: '5 min read',
      category: 'Travel Tips',
      image: '/api/placeholder/400/250'
    },
    {
      title: 'How to Become a Successful Airbnb Host',
      excerpt: 'Learn the secrets to maximizing your rental income and providing exceptional guest experiences.',
      author: 'Emily Rodriguez',
      date: 'December 15, 2024',
      readTime: '12 min read',
      category: 'Hosting',
      image: '/api/placeholder/400/250'
    },
    {
      title: 'Budget-Friendly Travel Destinations for 2025',
      excerpt: 'Explore amazing cities where you can find affordable apartment rentals without compromising on quality.',
      author: 'David Kim',
      date: 'December 12, 2024',
      readTime: '6 min read',
      category: 'Destinations',
      image: '/api/placeholder/400/250'
    },
    {
      title: 'Safety Tips for Solo Travelers',
      excerpt: 'Stay safe and secure during your travels with these essential safety guidelines.',
      author: 'Lisa Wang',
      date: 'December 10, 2024',
      readTime: '7 min read',
      category: 'Safety',
      image: '/api/placeholder/400/250'
    },
    {
      title: 'The Future of Apartment Rentals',
      excerpt: 'Discover how technology is transforming the way we find and book temporary accommodations.',
      author: 'Alex Thompson',
      date: 'December 8, 2024',
      readTime: '9 min read',
      category: 'Technology',
      image: '/api/placeholder/400/250'
    },
    {
      title: 'Sustainable Travel: Eco-Friendly Apartment Stays',
      excerpt: 'Learn how to make your travels more environmentally conscious while staying in apartments.',
      author: 'Maria Garcia',
      date: 'December 5, 2024',
      readTime: '6 min read',
      category: 'Sustainability',
      image: '/api/placeholder/400/250'
    }
  ]

  const categories = [
    { name: 'All Posts', count: 24 },
    { name: 'Travel Tips', count: 8 },
    { name: 'Hosting', count: 6 },
    { name: 'Destinations', count: 5 },
    { name: 'Safety', count: 3 },
    { name: 'Technology', count: 2 }
  ]

  const popularTags = [
    'Travel', 'Apartment Hunting', 'Budget Travel', 'Safety', 'Hosting Tips', 
    'New York', 'Europe', 'Solo Travel', 'Family Travel', 'Business Travel'
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-black mb-6">
              STAYNOVA Blog
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Expert insights, travel tips, and industry news to help you make the most 
              of your apartment rental experience.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search blog posts..."
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent text-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Featured Post
            </h2>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="h-64 lg:h-auto bg-gray-200 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-4">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium mr-4">
                    {featuredPost.category}
                  </span>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Clock className="w-4 h-4 mr-1" />
                    {featuredPost.readTime}
                  </div>
                </div>
                
                <h3 className="text-2xl lg:text-3xl font-bold text-black mb-4">
                  {featuredPost.title}
                </h3>
                
                <p className="text-gray-600 mb-6 text-lg">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                    <div>
                      <div className="font-semibold text-black">{featuredPost.author}</div>
                      <div className="text-sm text-gray-500">{featuredPost.date}</div>
                    </div>
                  </div>
                  <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="lg:w-2/3">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-black">Latest Posts</h2>
                <div className="flex items-center space-x-4">
                  <button className="flex items-center text-gray-600 hover:text-black transition-colors">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post, index) => (
                  <article key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
                    <div className="h-48 bg-gray-200 relative">
                      <div className="absolute top-4 left-4">
                        <span className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center text-gray-500 text-sm mb-3">
                        <Clock className="w-4 h-4 mr-1" />
                        {post.readTime}
                        <span className="mx-2">•</span>
                        <Calendar className="w-4 h-4 mr-1" />
                        {post.date}
                      </div>
                      
                      <h3 className="text-xl font-semibold text-black mb-3 line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-200 rounded-full mr-3"></div>
                          <span className="text-sm text-gray-600">{post.author}</span>
                        </div>
                        <button className="text-black font-semibold hover:text-gray-600 transition-colors flex items-center">
                          Read More
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              
              {/* Load More */}
              <div className="text-center mt-12">
                <button className="bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                  Load More Posts
                </button>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="space-y-8">
                {/* Categories */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                  <h3 className="text-xl font-semibold text-black mb-4">Categories</h3>
                  <div className="space-y-3">
                    {categories.map((category, index) => (
                      <button
                        key={index}
                        className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <span className="text-gray-700">{category.name}</span>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                          {category.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Popular Tags */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
                  <h3 className="text-xl font-semibold text-black mb-4">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map((tag, index) => (
                      <button
                        key={index}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Newsletter Signup */}
                <div className="bg-black rounded-2xl p-6 text-white">
                  <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
                  <p className="text-gray-300 mb-4">
                    Get the latest blog posts and travel tips delivered to your inbox.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 rounded-lg text-black"
                    />
                    <button className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Have a Story to Share?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            We're always looking for guest contributors and travel stories. 
            Share your experiences with our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Submit Your Story
            </a>
            <a 
              href="/newsletter" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors"
            >
              Subscribe to Updates
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
