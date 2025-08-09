"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Search, 
  Filter, 
  Calendar,
  DollarSign,
  Users,
  Clock,
  MapPin,
  Tag,
  ArrowRight,
  Heart,
  Bookmark
} from "lucide-react";
import { useState } from "react";

export default function CampaignsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBudget, setSelectedBudget] = useState("all");

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "fashion", name: "Fashion & Style" },
    { id: "tech", name: "Technology" },
    { id: "beauty", name: "Beauty & Skincare" },
    { id: "fitness", name: "Fitness & Health" },
    { id: "food", name: "Food & Lifestyle" },
    { id: "travel", name: "Travel" },
  ];

  const budgetRanges = [
    { id: "all", name: "All Budgets" },
    { id: "low", name: "₦10K - ₦50K" },
    { id: "medium", name: "₦50K - ₦100K" },
    { id: "high", name: "₦100K+" },
  ];

  const campaigns = [
    {
      id: 1,
      title: "Summer Fashion Collection Launch",
      brand: "StyleHub Nigeria",
      category: "Fashion & Style",
      budget: "₦75,000",
      deadline: "2024-02-25",
      location: "Lagos, Nigeria",
      description: "Looking for fashion influencers to showcase our new summer collection. Must have strong engagement with fashion-conscious audience.",
      requirements: ["10K+ followers", "Fashion niche", "Lagos based", "Previous brand collaborations"],
      deliverables: ["3 Instagram posts", "5 Instagram stories", "1 Reel"],
      applications: 24,
      timeLeft: "8 days",
      tags: ["Fashion", "Summer", "Collection", "Instagram"],
      brandLogo: "/api/placeholder/40/40",
      isBookmarked: false,
      isLiked: true
    },
    {
      id: 2,
      title: "Tech Product Review Campaign",
      brand: "TechNova",
      category: "Technology",
      budget: "₦120,000",
      deadline: "2024-03-01",
      location: "Remote",
      description: "Seeking tech reviewers to create authentic reviews of our latest smartphone. Looking for detailed, honest reviews.",
      requirements: ["Tech review experience", "15K+ followers", "Video content creation", "English fluency"],
      deliverables: ["1 YouTube review video", "3 Instagram posts", "Twitter thread"],
      applications: 18,
      timeLeft: "12 days",
      tags: ["Tech", "Review", "Smartphone", "YouTube"],
      brandLogo: "/api/placeholder/40/40",
      isBookmarked: true,
      isLiked: false
    },
    {
      id: 3,
      title: "Beauty Skincare Routine",
      brand: "GlowUp Beauty",
      category: "Beauty & Skincare",
      budget: "₦45,000",
      deadline: "2024-02-20",
      location: "Abuja, Nigeria",
      description: "Partner with us to create content around our new skincare line. Perfect for beauty enthusiasts and skincare advocates.",
      requirements: ["Beauty niche", "5K+ followers", "Skincare content", "Female creators"],
      deliverables: ["Before/after content", "Skincare routine video", "Product review"],
      applications: 31,
      timeLeft: "5 days",
      tags: ["Beauty", "Skincare", "Routine", "Review"],
      brandLogo: "/api/placeholder/40/40",
      isBookmarked: false,
      isLiked: false
    },
    {
      id: 4,
      title: "Fitness Equipment Demo",
      brand: "FitPro Nigeria",
      category: "Fitness & Health",
      budget: "₦90,000",
      deadline: "2024-03-05",
      location: "Remote",
      description: "Demonstrate our home fitness equipment in real workout scenarios. Show the effectiveness and ease of use.",
      requirements: ["Fitness niche", "Workout videos", "20K+ followers", "Home gym setup"],
      deliverables: ["Workout demonstration video", "Equipment review", "Social media posts"],
      applications: 15,
      timeLeft: "16 days",
      tags: ["Fitness", "Equipment", "Workout", "Demo"],
      brandLogo: "/api/placeholder/40/40",
      isBookmarked: false,
      isLiked: true
    },
    {
      id: 5,
      title: "Food Delivery App Promotion",
      brand: "QuickEats",
      category: "Food & Lifestyle",
      budget: "₦60,000",
      deadline: "2024-02-28",
      location: "Lagos, Nigeria",
      description: "Promote our food delivery service through authentic food ordering and review content. Focus on convenience and quality.",
      requirements: ["Food content", "Lagos location", "8K+ followers", "Story engagement"],
      deliverables: ["Food ordering experience", "Multiple story posts", "App review"],
      applications: 22,
      timeLeft: "11 days",
      tags: ["Food", "Delivery", "App", "Review"],
      brandLogo: "/api/placeholder/40/40",
      isBookmarked: true,
      isLiked: false
    },
    {
      id: 6,
      title: "Travel Destination Showcase",
      brand: "Explore Nigeria",
      category: "Travel",
      budget: "₦150,000",
      deadline: "2024-03-10",
      location: "Various Nigeria",
      description: "Showcase beautiful Nigerian destinations through high-quality travel content. Promote domestic tourism.",
      requirements: ["Travel content", "Photography skills", "25K+ followers", "Travel experience"],
      deliverables: ["Destination photos", "Travel vlogs", "Tourism promotion posts"],
      applications: 12,
      timeLeft: "21 days",
      tags: ["Travel", "Tourism", "Nigeria", "Photography"],
      brandLogo: "/api/placeholder/40/40",
      isBookmarked: false,
      isLiked: false
    }
  ];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || 
                           campaign.category.toLowerCase().includes(selectedCategory);
    
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout userType="creator">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Browse Campaigns</h1>
          <p className="text-gray-600">Discover and apply to campaigns that match your niche and audience.</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>

            {/* Budget Filter */}
            <select
              value={selectedBudget}
              onChange={(e) => setSelectedBudget(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {budgetRanges.map(range => (
                <option key={range.id} value={range.id}>{range.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-gray-600">
            Showing {filteredCampaigns.length} of {campaigns.length} campaigns
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select className="text-sm border border-gray-300 rounded px-2 py-1">
              <option>Newest</option>
              <option>Budget (High to Low)</option>
              <option>Budget (Low to High)</option>
              <option>Deadline</option>
            </select>
          </div>
        </div>

        {/* Campaigns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCampaigns.map((campaign) => (
            <div key={campaign.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              {/* Campaign Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg mr-3"></div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{campaign.title}</h3>
                      <p className="text-sm text-gray-600">{campaign.brand}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className={`p-2 rounded-lg ${campaign.isLiked ? 'text-red-500 bg-red-50' : 'text-gray-400 hover:text-red-500'}`}>
                      <Heart className="h-4 w-4" />
                    </button>
                    <button className={`p-2 rounded-lg ${campaign.isBookmarked ? 'text-primary-500 bg-primary-50' : 'text-gray-400 hover:text-primary-500'}`}>
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="text-gray-700 text-sm mb-4">{campaign.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {campaign.tags.map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Campaign Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span className="font-medium text-gray-900">{campaign.budget}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{campaign.timeLeft} left</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span>{campaign.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span>{campaign.applications} applications</span>
                  </div>
                </div>
              </div>

              {/* Requirements & Deliverables */}
              <div className="p-6 space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Requirements</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {campaign.requirements.map((req, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2"></span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Deliverables</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {campaign.deliverables.map((deliverable, index) => (
                      <li key={index} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-accent-500 rounded-full mr-2"></span>
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 border-t border-gray-100">
                <div className="flex space-x-3">
                  <button className="flex-1 bg-primary-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-600 transition-colors flex items-center justify-center">
                    Apply Now
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors">
            Load More Campaigns
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}