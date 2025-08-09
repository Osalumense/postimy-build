"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Camera, 
  Edit3, 
  MapPin, 
  Calendar,
  Globe,
  Instagram,
  Twitter,
  Youtube,
  Users,
  TrendingUp,
  DollarSign,
  Award,
  Star,
  Verified
} from "lucide-react";
import { useState } from "react";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const userProfile = {
    name: "Sarah Johnson",
    username: "@sarahjohnson",
    bio: "Fashion & Lifestyle Creator | Empowering women through style | Lagos, Nigeria 🇳🇬",
    location: "Lagos, Nigeria",
    joinDate: "January 2023",
    website: "www.sarahjohnson.com",
    avatar: "/api/placeholder/120/120",
    coverImage: "/api/placeholder/800/200",
    isVerified: true,
    
    // Stats
    stats: {
      followers: "45.2K",
      following: "1.2K",
      posts: "324",
      engagement: "6.8%"
    },

    // Social Links
    socialLinks: {
      instagram: "@sarahjohnson",
      twitter: "@sarah_j",
      youtube: "Sarah Johnson",
      tiktok: "@sarahjohnson"
    },

    // Creator specific data
    niches: ["Fashion", "Lifestyle", "Beauty"],
    languages: ["English", "Yoruba"],
    demographics: {
      ageRange: "18-34",
      gender: "Female 78%, Male 22%",
      topLocations: ["Lagos", "Abuja", "Port Harcourt"]
    },

    // Performance
    performance: {
      totalEarnings: "₦485,000",
      completedCampaigns: 23,
      averageRating: 4.9,
      responseTime: "2 hours"
    }
  };

  const recentWork = [
    {
      id: 1,
      brand: "StyleHub",
      campaign: "Summer Collection",
      date: "Jan 2024",
      image: "/api/placeholder/150/150",
      engagement: "12.5K views"
    },
    {
      id: 2,
      brand: "BeautyGlow",
      campaign: "Skincare Routine",
      date: "Dec 2023",
      image: "/api/placeholder/150/150",
      engagement: "8.9K views"
    },
    {
      id: 3,
      brand: "FashionForward",
      campaign: "Winter Trends",
      date: "Nov 2023",
      image: "/api/placeholder/150/150",
      engagement: "15.2K views"
    },
    {
      id: 4,
      brand: "LifestyleBrand",
      campaign: "Daily Essentials",
      date: "Oct 2023",
      image: "/api/placeholder/150/150",
      engagement: "9.7K views"
    }
  ];

  const reviews = [
    {
      id: 1,
      brand: "StyleHub",
      rating: 5,
      comment: "Sarah delivered exceptional content that perfectly captured our brand essence. Highly professional and creative!",
      date: "2 weeks ago"
    },
    {
      id: 2,
      brand: "BeautyGlow",
      rating: 5,
      comment: "Amazing collaboration! Sarah&apos;s authentic approach to our skincare products resulted in great engagement.",
      date: "1 month ago"
    },
    {
      id: 3,
      brand: "FashionForward",
      rating: 4,
      comment: "Great work ethic and beautiful content creation. Would definitely work with Sarah again.",
      date: "2 months ago"
    }
  ];

  return (
    <DashboardLayout userType="creator">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Cover Image & Profile Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Cover Image */}
          <div className="relative h-48 bg-gradient-to-r from-primary-400 to-accent-400">
            <button className="absolute top-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded-lg hover:bg-opacity-70 transition-opacity">
              <Camera className="h-4 w-4" />
            </button>
          </div>

          {/* Profile Info */}
          <div className="relative px-6 pb-6">
            {/* Avatar */}
            <div className="relative -mt-16 mb-4">
              <div className="w-32 h-32 bg-gray-200 rounded-full border-4 border-white relative">
                <button className="absolute bottom-2 right-2 bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600 transition-colors">
                  <Camera className="h-3 w-3" />
                </button>
              </div>
            </div>

            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <h1 className="text-2xl font-bold text-gray-900 mr-2">{userProfile.name}</h1>
                  {userProfile.isVerified && (
                    <Verified className="h-6 w-6 text-blue-500" />
                  )}
                </div>
                <p className="text-gray-600 mb-1">{userProfile.username}</p>
                <p className="text-gray-700 mb-3">{userProfile.bio}</p>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {userProfile.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Joined {userProfile.joinDate}
                  </div>
                  <div className="flex items-center">
                    <Globe className="h-4 w-4 mr-1" />
                    {userProfile.website}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center space-x-6 text-sm">
                  <div>
                    <span className="font-semibold text-gray-900">{userProfile.stats.followers}</span>
                    <span className="text-gray-600 ml-1">Followers</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">{userProfile.stats.following}</span>
                    <span className="text-gray-600 ml-1">Following</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">{userProfile.stats.posts}</span>
                    <span className="text-gray-600 ml-1">Posts</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900">{userProfile.stats.engagement}</span>
                    <span className="text-gray-600 ml-1">Engagement</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors flex items-center"
              >
                <Edit3 className="h-4 w-4 mr-2" />
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: "overview", name: "Overview" },
                { id: "portfolio", name: "Portfolio" },
                { id: "reviews", name: "Reviews" },
                { id: "analytics", name: "Analytics" },
                { id: "settings", name: "Settings" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? "border-primary-500 text-primary-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Performance Stats */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <DollarSign className="h-5 w-5 text-green-500 mr-2" />
                          <span className="text-sm text-gray-600">Total Earnings</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900">{userProfile.performance.totalEarnings}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Award className="h-5 w-5 text-blue-500 mr-2" />
                          <span className="text-sm text-gray-600">Campaigns</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900">{userProfile.performance.completedCampaigns}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Star className="h-5 w-5 text-yellow-500 mr-2" />
                          <span className="text-sm text-gray-600">Rating</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900">{userProfile.performance.averageRating}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <TrendingUp className="h-5 w-5 text-purple-500 mr-2" />
                          <span className="text-sm text-gray-600">Response Time</span>
                        </div>
                        <p className="text-xl font-bold text-gray-900">{userProfile.performance.responseTime}</p>
                      </div>
                    </div>
                  </div>

                  {/* Recent Work */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Work</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {recentWork.map((work) => (
                        <div key={work.id} className="group cursor-pointer">
                          <div className="aspect-square bg-gray-200 rounded-lg mb-2 overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-primary-200 to-accent-200 group-hover:scale-105 transition-transform"></div>
                          </div>
                          <p className="font-medium text-gray-900 text-sm">{work.brand}</p>
                          <p className="text-gray-600 text-xs">{work.campaign}</p>
                          <p className="text-gray-500 text-xs">{work.engagement}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Niches */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Niches</h3>
                    <div className="flex flex-wrap gap-2">
                      {userProfile.niches.map((niche, index) => (
                        <span key={index} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                          {niche}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Links */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <Instagram className="h-5 w-5 text-pink-500 mr-3" />
                        <span className="text-gray-700">{userProfile.socialLinks.instagram}</span>
                      </div>
                      <div className="flex items-center">
                        <Twitter className="h-5 w-5 text-blue-500 mr-3" />
                        <span className="text-gray-700">{userProfile.socialLinks.twitter}</span>
                      </div>
                      <div className="flex items-center">
                        <Youtube className="h-5 w-5 text-red-500 mr-3" />
                        <span className="text-gray-700">{userProfile.socialLinks.youtube}</span>
                      </div>
                    </div>
                  </div>

                  {/* Demographics */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Audience Demographics</h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-gray-600">Age Range:</span>
                        <span className="ml-2 font-medium">{userProfile.demographics.ageRange}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Gender:</span>
                        <span className="ml-2 font-medium">{userProfile.demographics.gender}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Top Locations:</span>
                        <span className="ml-2 font-medium">{userProfile.demographics.topLocations.join(", ")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Brand Reviews</h3>
                {reviews.map((review) => (
                  <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.brand}</h4>
                        <div className="flex items-center mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                            />
                          ))}
                          <span className="ml-2 text-sm text-gray-600">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Other tabs content would go here */}
            {activeTab !== "overview" && activeTab !== "reviews" && (
              <div className="text-center py-12">
                <p className="text-gray-500">Content for {activeTab} tab coming soon...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}