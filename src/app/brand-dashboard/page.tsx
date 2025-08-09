"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  TrendingUp, 
  DollarSign, 
  Briefcase, 
  Users, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Heart,
  MessageCircle,
  Plus,
  Search,
  Filter
} from "lucide-react";

export default function BrandDashboard() {
  const stats = [
    {
      name: "Active Campaigns",
      value: "12",
      change: "+3",
      changeType: "increase" as const,
      icon: Briefcase,
    },
    {
      name: "Total Spend",
      value: "₦1.2M",
      change: "+18%",
      changeType: "increase" as const,
      icon: DollarSign,
    },
    {
      name: "Creators Worked With",
      value: "45",
      change: "+8",
      changeType: "increase" as const,
      icon: Users,
    },
    {
      name: "Avg. Engagement",
      value: "6.2%",
      change: "+1.1%",
      changeType: "increase" as const,
      icon: TrendingUp,
    },
  ];

  const activeCampaigns = [
    {
      id: 1,
      title: "Summer Fashion Collection",
      creators: 8,
      budget: "₦150,000",
      status: "Active",
      deadline: "2024-02-20",
      applications: 24,
      engagement: { reach: "85K", engagement: "5.2%" }
    },
    {
      id: 2,
      title: "Tech Product Launch",
      creators: 5,
      budget: "₦200,000",
      status: "In Progress",
      deadline: "2024-02-25",
      applications: 18,
      engagement: { reach: "120K", engagement: "7.1%" }
    },
    {
      id: 3,
      title: "Fitness Equipment Demo",
      creators: 12,
      budget: "₦180,000",
      status: "Review",
      deadline: "2024-03-01",
      applications: 31,
      engagement: { reach: "95K", engagement: "4.8%" }
    },
  ];

  const topCreators = [
    {
      id: 1,
      name: "Sarah Johnson",
      niche: "Fashion & Lifestyle",
      followers: "45.2K",
      engagement: "6.8%",
      rating: 4.9,
      avatar: "/api/placeholder/40/40"
    },
    {
      id: 2,
      name: "Michael Chen",
      niche: "Tech Reviews",
      followers: "32.1K",
      engagement: "8.2%",
      rating: 4.8,
      avatar: "/api/placeholder/40/40"
    },
    {
      id: 3,
      name: "Aisha Okafor",
      niche: "Beauty & Skincare",
      followers: "28.5K",
      engagement: "7.5%",
      rating: 4.9,
      avatar: "/api/placeholder/40/40"
    },
    {
      id: 4,
      name: "David Williams",
      niche: "Fitness & Health",
      followers: "51.3K",
      engagement: "5.9%",
      rating: 4.7,
      avatar: "/api/placeholder/40/40"
    },
  ];

  const recentApplications = [
    { creator: "Emma Thompson", campaign: "Summer Fashion", time: "2 hours ago", status: "pending" },
    { creator: "James Wilson", campaign: "Tech Product Launch", time: "4 hours ago", status: "approved" },
    { creator: "Fatima Ahmed", campaign: "Fitness Equipment", time: "6 hours ago", status: "pending" },
    { creator: "Chris Brown", campaign: "Summer Fashion", time: "1 day ago", status: "rejected" },
  ];

  return (
    <DashboardLayout userType="brand">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Brand Dashboard</h1>
            <p className="text-gray-600">Manage your campaigns and discover creators.</p>
          </div>
          <button className="bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors flex items-center">
            <Plus className="h-4 w-4 mr-2" />
            Create Campaign
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className="p-3 bg-primary-50 rounded-lg">
                  <stat.icon className="h-6 w-6 text-primary-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                {stat.changeType === "increase" ? (
                  <ArrowUpRight className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-sm font-medium ml-1 ${
                  stat.changeType === "increase" ? "text-green-600" : "text-red-600"
                }`}>
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-1">from last month</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Campaigns */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Active Campaigns</h2>
                <button className="text-primary-600 text-sm font-medium hover:text-primary-700">
                  View All
                </button>
              </div>
              <div className="p-6 space-y-4">
                {activeCampaigns.map((campaign) => (
                  <div key={campaign.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{campaign.title}</h3>
                        <p className="text-sm text-gray-600">{campaign.creators} creators • {campaign.applications} applications</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        campaign.status === "Active" 
                          ? "bg-green-100 text-green-800"
                          : campaign.status === "In Progress"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}>
                        {campaign.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        Due: {campaign.deadline}
                      </div>
                      <div className="font-semibold text-gray-900">{campaign.budget}</div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {campaign.engagement.reach} reach
                      </div>
                      <div className="flex items-center">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        {campaign.engagement.engagement} engagement
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Applications */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
              </div>
              <div className="p-6 space-y-4">
                {recentApplications.map((app, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{app.creator}</p>
                      <p className="text-xs text-gray-600">{app.campaign}</p>
                      <p className="text-xs text-gray-500">{app.time}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      app.status === "approved" 
                        ? "bg-green-100 text-green-800"
                        : app.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-3">
                <button className="w-full bg-primary-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-600 transition-colors">
                  Create Campaign
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  Browse Creators
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  View Analytics
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Top Creators */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recommended Creators</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Search className="h-4 w-4" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Filter className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {topCreators.map((creator) => (
                <div key={creator.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">{creator.name}</h3>
                      <p className="text-xs text-gray-600">{creator.niche}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Followers:</span>
                      <span className="font-medium">{creator.followers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Engagement:</span>
                      <span className="font-medium">{creator.engagement}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rating:</span>
                      <span className="font-medium">⭐ {creator.rating}</span>
                    </div>
                  </div>
                  
                  <button className="w-full mt-3 bg-primary-50 text-primary-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors">
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}