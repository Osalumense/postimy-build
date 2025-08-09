'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowRight, Star, Shield, Users, CheckCircle, TrendingUp, DollarSign, Target } from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen mx-auto bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/98 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-black rounded-2xl mr-4 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="text-3xl font-bold text-black tracking-tight">Postimy</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-center flex-1 mx-16">
              <div className="flex items-center space-x-16">
                <a href="#features" className="text-gray-600 hover:text-black font-medium transition-all duration-300 relative group">
                  Features
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#how-it-works" className="text-gray-600 hover:text-black font-medium transition-all duration-300 relative group">
                  How it Works
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#testimonials" className="text-gray-600 hover:text-black font-medium transition-all duration-300 relative group">
                  Testimonials
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
                </a>
              </div>
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/login" className="text-gray-600 hover:text-black font-medium px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-gray-50">
                Sign In
              </Link>
              <Link href="/signup" className="bg-black text-white px-10 py-4 rounded-2xl font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 flex items-center gap-3">
                Get Started
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-black transition-colors duration-300 p-2"
              >
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-6 py-8 space-y-6">
              <a href="#features" className="block text-gray-600 hover:text-black font-medium py-3 text-lg transition-colors duration-300">Features</a>
              <a href="#how-it-works" className="block text-gray-600 hover:text-black font-medium py-3 text-lg transition-colors duration-300">How it Works</a>
              <a href="#testimonials" className="block text-gray-600 hover:text-black font-medium py-3 text-lg transition-colors duration-300">Testimonials</a>
              <div className="pt-6 space-y-4 border-t border-gray-100">
                <Link href="/login" className="block text-center text-gray-600 hover:text-black font-medium py-4 text-lg transition-colors duration-300">
                  Sign In
                </Link>
                <Link href="/signup" className="block text-center bg-black text-white py-4 rounded-2xl font-semibold text-lg shadow-lg">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 bg-white relative overflow-hidden">
        {/* Subtle background elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-black rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-gray-400 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-1/4 left-1/2 w-1.5 h-1.5 bg-black rounded-full opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-8 leading-tight tracking-tight">
            Connect African 
            <span className="block text-gray-700 mt-2">
              Creators & Brands
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            The premier platform where authentic African creators meet global brands for 
            meaningful partnerships that drive real results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link href="/signup?role=creator" className="group bg-black text-white px-12 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-3 min-w-[240px] justify-center">
              Start Creating
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link href="/signup?role=brand" className="group border-2 border-black text-black px-12 py-4 rounded-full font-semibold text-lg hover:bg-black hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-3 min-w-[240px] justify-center">
              Find Creators
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-12 text-gray-500">
            <div className="flex items-center gap-3 group cursor-default">
              <div className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center group-hover:border-black transition-colors duration-300">
                <Star className="w-5 h-5 text-black" />
              </div>
              <span className="text-base font-medium">4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-3 group cursor-default">
              <div className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center group-hover:border-black transition-colors duration-300">
                <Shield className="w-5 h-5 text-black" />
              </div>
              <span className="text-base font-medium">Secure & Trusted</span>
            </div>
            <div className="flex items-center gap-3 group cursor-default">
              <div className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center group-hover:border-black transition-colors duration-300">
                <Users className="w-5 h-5 text-black" />
              </div>
              <span className="text-base font-medium">10K+ Active Users</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6 tracking-tight">
              Trusted by Creators
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of successful creators across Africa
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group cursor-default">
              <div className="bg-white p-10 rounded-2xl border border-gray-200 hover:border-black transition-all duration-300 hover:shadow-lg">
                <div className="text-5xl font-bold text-black mb-4">10K+</div>
                <div className="text-xl font-semibold text-black mb-3">Active Creators</div>
                <div className="text-base text-gray-600 leading-relaxed">Building their brands and earning consistently</div>
              </div>
            </div>
            <div className="text-center group cursor-default">
              <div className="bg-white p-10 rounded-2xl border border-gray-200 hover:border-black transition-all duration-300 hover:shadow-lg">
                <div className="text-5xl font-bold text-black mb-4">500+</div>
                <div className="text-xl font-semibold text-black mb-3">Brand Partners</div>
                <div className="text-base text-gray-600 leading-relaxed">Global companies trusting African talent</div>
              </div>
            </div>
            <div className="text-center group cursor-default">
              <div className="bg-white p-10 rounded-2xl border border-gray-200 hover:border-black transition-all duration-300 hover:shadow-lg">
                <div className="text-5xl font-bold text-black mb-4">₦50M+</div>
                <div className="text-xl font-semibold text-black mb-3">Creator Earnings</div>
                <div className="text-base text-gray-600 leading-relaxed">Total payouts to our creator community</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-8 tracking-tight">
              How It Works
            </h2>
            <p className="text-2xl text-gray-500 max-w-4xl mx-auto leading-relaxed font-light">
              Simple steps to start your creator journey or find the perfect creators
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center group cursor-default">
              <div className="relative">
                <div className="bg-gray-50 p-16 rounded-3xl border border-gray-100 hover:border-black transition-all duration-500 hover:shadow-xl">
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-xl">
                    1
                  </div>
                  <div className="w-20 h-20 border-2 border-black rounded-full flex items-center justify-center mx-auto mb-8">
                    <Users className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="text-3xl font-bold text-black mb-6">Create Profile</h3>
                  <p className="text-lg text-gray-500 leading-relaxed">
                    Sign up and build your creator profile with your social stats, niche, and portfolio to showcase your unique style
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center group cursor-default">
              <div className="relative">
                <div className="bg-gray-50 p-16 rounded-3xl border border-gray-100 hover:border-black transition-all duration-500 hover:shadow-xl">
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-xl">
                    2
                  </div>
                  <div className="w-20 h-20 border-2 border-black rounded-full flex items-center justify-center mx-auto mb-8">
                    <Target className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="text-3xl font-bold text-black mb-6">Get Matched</h3>
                  <p className="text-lg text-gray-500 leading-relaxed">
                    Our AI-powered system matches you with relevant campaigns or helps brands discover perfect creators for their needs
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center group cursor-default">
              <div className="relative">
                <div className="bg-gray-50 p-16 rounded-3xl border border-gray-100 hover:border-black transition-all duration-500 hover:shadow-xl">
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-xl">
                    3
                  </div>
                  <div className="w-20 h-20 border-2 border-black rounded-full flex items-center justify-center mx-auto mb-8">
                    <DollarSign className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="text-3xl font-bold text-black mb-6">Get Paid</h3>
                  <p className="text-lg text-gray-500 leading-relaxed">
                    Complete campaigns and receive secure, fast payments through our integrated Paystack system with full transparency
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-8 tracking-tight">
              Why Choose Postimy?
            </h2>
            <p className="text-2xl text-gray-500 max-w-4xl mx-auto leading-relaxed font-light">
              Everything you need to succeed as a creator or find the perfect talent
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                icon: <Target className="w-8 h-8" />,
                title: "AI-Powered Matching",
                description: "Advanced algorithm connects creators with relevant campaigns and helps brands discover perfect talent."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Secure Payments",
                description: "Integrated Paystack ensures fast, secure payments with full transparency and detailed tracking."
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Real-time Analytics",
                description: "Track campaign performance, earnings, and audience insights with comprehensive analytics."
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Global Reach",
                description: "Connect with international brands and African creators across multiple countries."
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: "24/7 Support",
                description: "Dedicated support team with comprehensive resources and personalized assistance."
              },
              {
                icon: <DollarSign className="w-8 h-8" />,
                title: "Content Protection",
                description: "Advanced content moderation and IP protection for creators and brands."
              }
            ].map((feature, index) => (
              <div key={index} className="group cursor-default">
                <div className="bg-white p-12 rounded-2xl border border-gray-100 hover:border-black transition-all duration-500 hover:shadow-xl h-full">
                  <div className="w-16 h-16 border-2 border-black rounded-2xl flex items-center justify-center text-black mb-8 group-hover:bg-black group-hover:text-white transition-all duration-500">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-6">{feature.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-lg">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl font-bold text-black mb-8 tracking-tight">
              What Our Community Says
            </h2>
            <p className="text-2xl text-gray-500 max-w-3xl mx-auto leading-relaxed font-light">
              Real stories from creators and brands who&apos;ve found success on Postimy
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                name: "Adaora Okafor",
                role: "Fashion Influencer",
                content: "Postimy connected me with amazing brands that align with my values. The payment system is seamless and I&apos;ve tripled my income!",
                avatar: "A",
                rating: 5,
                followers: "250K"
              },
              {
                name: "Kemi Brands",
                role: "Marketing Director",
                content: "Finding authentic African creators has never been easier. The ROI on our campaigns increased by 300% within the first quarter.",
                avatar: "K",
                rating: 5,
                company: "TechCorp Africa"
              },
              {
                name: "Tunde Adebayo",
                role: "Tech Content Creator",
                content: "The analytics dashboard helps me understand my audience better and negotiate fair rates. Best platform for creators!",
                avatar: "T",
                rating: 5,
                followers: "180K"
              }
            ].map((testimonial, index) => (
              <div key={index} className="group cursor-default">
                <div className="bg-gray-50 p-12 rounded-2xl border border-gray-100 hover:border-black transition-all duration-500 hover:shadow-xl h-full">
                  <div className="flex mb-8">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-black fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-10 text-lg leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-lg font-bold mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <h4 className="font-bold text-black text-lg">{testimonial.name}</h4>
                      <p className="text-gray-500 font-medium">{testimonial.role}</p>
                      {testimonial.followers && (
                        <p className="text-gray-400 text-sm">{testimonial.followers} followers</p>
                      )}
                      {testimonial.company && (
                        <p className="text-gray-400 text-sm">{testimonial.company}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
        {/* Subtle background elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-black rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute top-1/3 left-1/3 w-1 h-1 bg-gray-400 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-1/4 right-1/2 w-1.5 h-1.5 bg-black rounded-full opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto text-center px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-8 leading-tight tracking-tight">
            Ready to Transform Your 
            <span className="block text-gray-600 mt-2">
              Creator Journey?
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Join thousands of creators and brands already succeeding on Postimy. 
            Start earning, growing, and building meaningful partnerships today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link 
              href="/signup?role=creator" 
              className="group bg-black text-white px-12 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-3 min-w-[240px] justify-center"
            >
              Start as Creator
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link 
              href="/signup?role=brand" 
              className="group border-2 border-black text-black px-12 py-4 rounded-full font-semibold text-lg hover:bg-black hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-3 min-w-[240px] justify-center"
            >
              Start as Brand
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-12 text-gray-500">
            <div className="flex items-center gap-3 group cursor-default">
              <div className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center group-hover:border-black transition-colors duration-300">
                <Shield className="w-5 h-5 text-black" />
              </div>
              <span className="text-base font-medium">Secure & Trusted</span>
            </div>
            <div className="flex items-center gap-3 group cursor-default">
              <div className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center group-hover:border-black transition-colors duration-300">
                <Users className="w-5 h-5 text-black" />
              </div>
              <span className="text-base font-medium">10K+ Active Users</span>
            </div>
            <div className="flex items-center gap-3 group cursor-default">
              <div className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center group-hover:border-black transition-colors duration-300">
                <Star className="w-5 h-5 text-black" />
              </div>
              <span className="text-base font-medium">4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-black rounded-2xl mr-4 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">P</span>
                </div>
                <span className="text-3xl font-bold text-black">Postimy</span>
              </div>
              <p className="text-gray-500 mb-10 max-w-md text-lg leading-relaxed">
                Connecting African creators with global brands for authentic partnerships and meaningful collaborations.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-all duration-300">
                  <span className="sr-only">Twitter</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-all duration-300">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323C6.001 8.198 7.152 7.708 8.449 7.708s2.448.49 3.323 1.416c.875.875 1.365 2.026 1.365 3.323s-.49 2.448-1.365 3.323c-.875.807-2.026 1.218-3.323 1.218zm7.718-1.297c-.875.875-2.026 1.297-3.323 1.297s-2.448-.422-3.323-1.297c-.875-.875-1.297-2.026-1.297-3.323s.422-2.448 1.297-3.323c.875-.875 2.026-1.297 3.323-1.297s2.448.422 3.323 1.297c.875.875 1.297 2.026 1.297 3.323s-.422 2.448-1.297 3.323z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-all duration-300">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-8 text-black">Platform</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-gray-500 hover:text-black transition-colors text-lg block">For Creators</a></li>
                <li><a href="#" className="text-gray-500 hover:text-black transition-colors text-lg block">For Brands</a></li>
                <li><a href="#" className="text-gray-500 hover:text-black transition-colors text-lg block">Pricing</a></li>
                <li><a href="#" className="text-gray-500 hover:text-black transition-colors text-lg block">Features</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-8 text-black">Support</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-gray-500 hover:text-black transition-colors text-lg block">Help Center</a></li>
                <li><a href="#" className="text-gray-500 hover:text-black transition-colors text-lg block">Contact Us</a></li>
                <li><a href="#" className="text-gray-500 hover:text-black transition-colors text-lg block">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-500 hover:text-black transition-colors text-lg block">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 mt-20 pt-12">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-lg mb-6 md:mb-0">
                © 2024 Postimy. All rights reserved. Made with ❤️ for African creators.
              </p>
              <div className="flex items-center space-x-8">
                <span className="text-gray-400 text-sm">🇳🇬 Nigeria</span>
                <span className="text-gray-400 text-sm">🇰🇪 Kenya</span>
                <span className="text-gray-400 text-sm">🇿🇦 South Africa</span>
                <span className="text-gray-400 text-sm">🇬🇭 Ghana</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
