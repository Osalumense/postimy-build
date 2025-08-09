"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Search, 
  Filter, 
  MapPin, 
  Users, 
  Heart, 
  MessageCircle,
  Star,
  Instagram,
  Twitter,
  Youtube,
  TrendingUp,
  Eye,
  ChevronDown
} from "lucide-react";

export default function CreatorsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    "All Categories",
    "Fashion & Style",
    "Beauty & Skincare",
    "Fitness & Health",
    "Food & Cooking",
    "Travel & Lifestyle",
    "Tech & Gaming",
    "Business & Finance",
    "Entertainment"
  ];

  const locations = [
    "All Locations",
    "Lagos, Nigeria",
    "Abuja, Nigeria",
    "Port Harcourt, Nigeria",
    "Kano, Nigeria",
    "Ibadan, Nigeria",
    "Accra, Ghana",
    "Nairobi, Kenya",
    "Cape Town, South Africa"
  ];

  const creators = [
    {
      id: 1,
      name: "Adunni Ade",
      username: "@adunniade",
      avatar: "AA",
      location: "Lagos, Nigeria",
      category: "Fashion & Style",
      followers: "2.5M",
      engagement: "4.8%",
      rating: 4.9,
      reviews: 127,
      price: "₦150,000 - ₦300,000",
      bio: "Fashion influencer and actress passionate about African fashion and lifestyle.",
      platforms: [
        { name: "Instagram", followers: "1.8M", icon: Instagram },
        { name: "Twitter", followers: "450K", icon: Twitter },
        { name: "YouTube", followers: "250K", icon: Youtube }
      ],
      recentWork: [
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=150&h=150&fit=crop"
      ],
      verified: true,
      available: true
    },
    {
      id: 2,
      name: "Kemi Adetiba",
      username: "@kemiadetiba",
      avatar: "KA",
      location: "Lagos, Nigeria",
      category: "Entertainment",
      followers: "1.2M",
      engagement: "6.2%",
      rating: 4.8,
      reviews: 89,
      price: "₦200,000 - ₦500,000",
      bio: "Award-winning filmmaker and content creator. Storytelling through visual media.",
      platforms: [
        { name: "Instagram", followers: "800K", icon: Instagram },
        { name: "Twitter", followers: "300K", icon: Twitter },
        { name: "YouTube", followers: "100K", icon: Youtube }
      ],
      recentWork: [
        "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1611348586804-61bf6c080437?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=150&h=150&fit=crop"
      ],
      verified: true,
      available: false
    },
    {
      id: 3,
      name: "Fisayo Fosudo",
      username: "@fisayofosudo",
      avatar: "FF",
      location: "Lagos, Nigeria",
      category: "Tech & Gaming",
      followers: "890K",
      engagement: "5.4%",
      rating: 4.7,
      reviews: 156,
      price: "₦100,000 - ₦250,000",
      bio: "Tech reviewer and gadget enthusiast. Making technology accessible to everyone.",
      platforms: [
        { name: "Instagram", followers: "400K", icon: Instagram },
        { name: "Twitter", followers: "350K", icon: Twitter },
        { name: "YouTube", followers: "140K", icon: Youtube }
      ],
      recentWork: [
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=150&h=150&fit=crop"
      ],
      verified: true,
      available: true
    },
    {
      id: 4,
      name: "Dimma Umeh",
      username: "@dimma_umeh",
      avatar: "DU",
      location: "Abuja, Nigeria",
      category: "Beauty & Skincare",
      followers: "650K",
      engagement: "7.1%",
      rating: 4.9,
      reviews: 203,
      price: "₦80,000 - ₦180,000",
      bio: "Beauty enthusiast and skincare expert. Promoting natural beauty and self-care.",
      platforms: [
        { name: "Instagram", followers: "500K", icon: Instagram },
        { name: "Twitter", followers: "100K", icon: Twitter },
        { name: "YouTube", followers: "50K", icon: Youtube }
      ],
      recentWork: [
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=150&h=150&fit=crop"
      ],
      verified: false,
      available: true
    }
  ];

  const filteredCreators = creators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || creator.category === selectedCategory;
    const matchesLocation = selectedLocation === "all" || creator.location === selectedLocation;
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <DashboardLayout userType="brand">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Find Creators</h1>
          <p className="text-gray-600">Discover and connect with talented content creators for your campaigns</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search creators by name, username, or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map((category, index) => (
                  <option key={index} value={index === 0 ? "all" : category}>
                    {category}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>

            {/* Location Filter */}
            <div className="relative">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-8 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {locations.map((location, index) => (
                  <option key={index} value={index === 0 ? "all" : location}>
                    {location}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>

            {/* Advanced Filters Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Followers Range
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Any</option>
                    <option>10K - 100K</option>
                    <option>100K - 500K</option>
                    <option>500K - 1M</option>
                    <option>1M+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Engagement Rate
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Any</option>
                    <option>1% - 3%</option>
                    <option>3% - 5%</option>
                    <option>5% - 7%</option>
                    <option>7%+</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                    <option>Any</option>
                    <option>₦50K - ₦100K</option>
                    <option>₦100K - ₦200K</option>
                    <option>₦200K - ₦500K</option>
                    <option>₦500K+</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing {filteredCreators.length} creator{filteredCreators.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Creators Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCreators.map((creator) => (
            <div key={creator.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              {/* Creator Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium">
                      {creator.avatar}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900">{creator.name}</h3>
                        {creator.verified && (
                          <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                            <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">{creator.username}</p>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    creator.available 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    {creator.available ? "Available" : "Busy"}
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4">{creator.bio}</p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{creator.followers}</span>
                    </div>
                    <p className="text-xs text-gray-500">Followers</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 text-gray-600">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm">{creator.engagement}</span>
                    </div>
                    <p className="text-xs text-gray-500">Engagement</p>
                  </div>
                </div>

                {/* Location and Category */}
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{creator.location}</span>
                  </div>
                  <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">
                    {creator.category}
                  </span>
                </div>

                {/* Rating and Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{creator.rating}</span>
                    <span className="text-xs text-gray-500">({creator.reviews} reviews)</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{creator.price}</p>
                    <p className="text-xs text-gray-500">per campaign</p>
                  </div>
                </div>

                {/* Platforms */}
                <div className="flex items-center space-x-3 mb-4">
                  {creator.platforms.map((platform, index) => (
                    <div key={index} className="flex items-center space-x-1 text-xs text-gray-600">
                      <platform.icon className="w-4 h-4" />
                      <span>{platform.followers}</span>
                    </div>
                  ))}
                </div>

                {/* Recent Work */}
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-900 mb-2">Recent Work</p>
                  <div className="flex space-x-2">
                    {creator.recentWork.map((work, index) => (
                      <img
                        key={index}
                        src={work}
                        alt={`Work ${index + 1}`}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-primary-500 text-white py-2 px-4 rounded-lg hover:bg-primary-600 transition-colors">
                    Contact
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {filteredCreators.length > 0 && (
          <div className="text-center mt-8">
            <button className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              Load More Creators
            </button>
          </div>
        )}

        {/* No Results */}
        {filteredCreators.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No creators found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}