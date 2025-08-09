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
  MessageCircle
} from "lucide-react";

export default function CreatorDashboard() {
  const stats = [
    {
      name: "Total Earnings",
      value: "₦245,000",
      change: "+12%",
      changeType: "increase" as const,
      icon: DollarSign,
    },
    {
      name: "Active Campaigns",
      value: "8",
      change: "+2",
      changeType: "increase" as const,
      icon: Briefcase,
    },
    {
      name: "Total Followers",
      value: "24.5K",
      change: "+5.2%",
      changeType: "increase" as const,
      icon: Users,
    },
    {
      name: "Engagement Rate",
      value: "4.8%",
      change: "-0.3%",
      changeType: "decrease" as const,
      icon: TrendingUp,
    },
  ];

  const recentCampaigns = [
    {
      id: 1,
      brand: "TechBrand Nigeria",
      title: "Smartphone Review Campaign",
      status: "Active",
      deadline: "2024-02-15",
      payment: "₦45,000",
      engagement: { views: "12.5K", likes: "890", comments: "156" }
    },
    {
      id: 2,
      brand: "Fashion Forward",
      title: "Summer Collection Showcase",
      status: "Completed",
      deadline: "2024-01-28",
      payment: "₦32,000",
      engagement: { views: "8.2K", likes: "654", comments: "89" }
    },
    {
      id: 3,
      brand: "Fitness Pro",
      title: "Workout Equipment Demo",
      status: "In Review",
      deadline: "2024-02-20",
      payment: "₦28,000",
      engagement: { views: "15.1K", likes: "1.2K", comments: "203" }
    },
  ];

  const upcomingDeadlines = [
    { campaign: "Smartphone Review", brand: "TechBrand", deadline: "Feb 15", daysLeft: 3 },
    { campaign: "Workout Equipment", brand: "Fitness Pro", deadline: "Feb 20", daysLeft: 8 },
    { campaign: "Beauty Products", brand: "Glow Beauty", deadline: "Feb 25", daysLeft: 13 },
  ];

  return (
    <DashboardLayout userType="creator">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, John!</h1>
          <p className="text-gray-600">Here&apos;s what&apos;s happening with your creator journey.</p>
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
          {/* Recent Campaigns */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Recent Campaigns</h2>
              </div>
              <div className="p-6 space-y-4">
                {recentCampaigns.map((campaign) => (
                  <div key={campaign.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{campaign.title}</h3>
                        <p className="text-sm text-gray-600">{campaign.brand}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        campaign.status === "Active" 
                          ? "bg-green-100 text-green-800"
                          : campaign.status === "Completed"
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
                      <div className="font-semibold text-gray-900">{campaign.payment}</div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {campaign.engagement.views}
                      </div>
                      <div className="flex items-center">
                        <Heart className="h-4 w-4 mr-1" />
                        {campaign.engagement.likes}
                      </div>
                      <div className="flex items-center">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        {campaign.engagement.comments}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Upcoming Deadlines</h2>
              </div>
              <div className="p-6 space-y-4">
                {upcomingDeadlines.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{item.campaign}</p>
                      <p className="text-xs text-gray-600">{item.brand}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{item.deadline}</p>
                      <p className={`text-xs ${
                        item.daysLeft <= 5 ? "text-red-600" : "text-gray-600"
                      }`}>
                        {item.daysLeft} days left
                      </p>
                    </div>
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
                  Browse Campaigns
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  Update Profile
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  View Analytics
                </button>
              </div>
            </div>

            {/* Earnings Summary */}
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl text-white p-6">
              <h3 className="font-semibold mb-2">This Month&apos;s Earnings</h3>
              <p className="text-2xl font-bold mb-1">₦89,500</p>
              <p className="text-primary-100 text-sm">+23% from last month</p>
              <button className="mt-4 bg-white text-primary-600 py-2 px-4 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors">
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}