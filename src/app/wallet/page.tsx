"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft,
  CreditCard,
  Download,
  Filter,
  Calendar,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import { useState } from "react";

export default function WalletPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPeriod, setSelectedPeriod] = useState("30days");

  const walletData = {
    balance: "₦245,750",
    pendingEarnings: "₦89,500",
    totalEarnings: "₦1,245,000",
    thisMonthEarnings: "₦89,500",
    lastWithdrawal: "₦150,000",
    withdrawalDate: "Jan 15, 2024"
  };

  const transactions = [
    {
      id: 1,
      type: "earning",
      description: "Payment from StyleHub - Summer Collection Campaign",
      amount: "₦45,000",
      date: "2024-01-28",
      status: "completed",
      campaign: "Summer Collection"
    },
    {
      id: 2,
      type: "withdrawal",
      description: "Withdrawal to GTBank Account",
      amount: "-₦150,000",
      date: "2024-01-25",
      status: "completed",
      reference: "WD-2024-001"
    },
    {
      id: 3,
      type: "earning",
      description: "Payment from TechNova - Product Review",
      amount: "₦32,000",
      date: "2024-01-22",
      status: "pending",
      campaign: "Product Review"
    },
    {
      id: 4,
      type: "earning",
      description: "Payment from BeautyGlow - Skincare Campaign",
      amount: "₦28,000",
      date: "2024-01-20",
      status: "completed",
      campaign: "Skincare Campaign"
    },
    {
      id: 5,
      type: "withdrawal",
      description: "Withdrawal to Access Bank Account",
      amount: "-₦100,000",
      date: "2024-01-15",
      status: "completed",
      reference: "WD-2024-002"
    },
    {
      id: 6,
      type: "earning",
      description: "Payment from FitPro - Equipment Demo",
      amount: "₦55,000",
      date: "2024-01-12",
      status: "completed",
      campaign: "Equipment Demo"
    }
  ];

  const paymentMethods = [
    {
      id: 1,
      type: "bank",
      name: "GTBank",
      details: "****1234",
      isDefault: true
    },
    {
      id: 2,
      type: "bank",
      name: "Access Bank",
      details: "****5678",
      isDefault: false
    }
  ];

  const earningsChart = [
    { month: "Aug", amount: 85000 },
    { month: "Sep", amount: 120000 },
    { month: "Oct", amount: 95000 },
    { month: "Nov", amount: 140000 },
    { month: "Dec", amount: 110000 },
    { month: "Jan", amount: 89500 }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-50";
      case "pending":
        return "text-yellow-600 bg-yellow-50";
      case "failed":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <DashboardLayout userType="creator">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Wallet & Payments</h1>
            <p className="text-gray-600">Manage your earnings and payment methods.</p>
          </div>
          <button className="bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors flex items-center">
            <ArrowUpRight className="h-4 w-4 mr-2" />
            Withdraw Funds
          </button>
        </div>

        {/* Wallet Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Wallet className="h-8 w-8" />
              <span className="text-primary-100 text-sm">Available Balance</span>
            </div>
            <p className="text-3xl font-bold mb-1">{walletData.balance}</p>
            <p className="text-primary-100 text-sm">Ready for withdrawal</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <Clock className="h-6 w-6 text-yellow-500" />
              <span className="text-gray-600 text-sm">Pending</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{walletData.pendingEarnings}</p>
            <p className="text-gray-600 text-sm">Processing payments</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="h-6 w-6 text-green-500" />
              <span className="text-gray-600 text-sm">This Month</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{walletData.thisMonthEarnings}</p>
            <p className="text-green-600 text-sm">+23% from last month</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="h-6 w-6 text-blue-500" />
              <span className="text-gray-600 text-sm">Total Earned</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-1">{walletData.totalEarnings}</p>
            <p className="text-gray-600 text-sm">All time earnings</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: "overview", name: "Overview" },
                { id: "transactions", name: "Transactions" },
                { id: "methods", name: "Payment Methods" },
                { id: "analytics", name: "Analytics" }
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
                {/* Recent Transactions */}
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
                    <button className="text-primary-600 text-sm font-medium hover:text-primary-700">
                      View All
                    </button>
                  </div>
                  <div className="space-y-3">
                    {transactions.slice(0, 5).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center">
                          <div className={`p-2 rounded-lg mr-3 ${
                            transaction.type === "earning" ? "bg-green-50" : "bg-blue-50"
                          }`}>
                            {transaction.type === "earning" ? (
                              <ArrowDownLeft className="h-4 w-4 text-green-500" />
                            ) : (
                              <ArrowUpRight className="h-4 w-4 text-blue-500" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{transaction.description}</p>
                            <p className="text-sm text-gray-600">{transaction.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${
                            transaction.type === "earning" ? "text-green-600" : "text-blue-600"
                          }`}>
                            {transaction.amount}
                          </p>
                          <div className="flex items-center justify-end mt-1">
                            {getStatusIcon(transaction.status)}
                            <span className={`ml-1 text-xs px-2 py-1 rounded-full ${getStatusColor(transaction.status)}`}>
                              {transaction.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions & Info */}
                <div className="space-y-6">
                  {/* Quick Actions */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-600 transition-colors flex items-center justify-center">
                        <ArrowUpRight className="h-4 w-4 mr-2" />
                        Withdraw Funds
                      </button>
                      <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center">
                        <Download className="h-4 w-4 mr-2" />
                        Download Statement
                      </button>
                      <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Add Payment Method
                      </button>
                    </div>
                  </div>

                  {/* Payment Methods */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h3>
                    <div className="space-y-3">
                      {paymentMethods.map((method) => (
                        <div key={method.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div className="flex items-center">
                            <CreditCard className="h-5 w-5 text-gray-400 mr-3" />
                            <div>
                              <p className="font-medium text-gray-900">{method.name}</p>
                              <p className="text-sm text-gray-600">{method.details}</p>
                            </div>
                          </div>
                          {method.isDefault && (
                            <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Last Withdrawal */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">Last Withdrawal</h4>
                    <p className="text-2xl font-bold text-gray-900">{walletData.lastWithdrawal}</p>
                    <p className="text-sm text-gray-600">{walletData.withdrawalDate}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "transactions" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">All Transactions</h3>
                  <div className="flex items-center space-x-3">
                    <select 
                      value={selectedPeriod}
                      onChange={(e) => setSelectedPeriod(e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    >
                      <option value="7days">Last 7 days</option>
                      <option value="30days">Last 30 days</option>
                      <option value="90days">Last 90 days</option>
                      <option value="1year">Last year</option>
                    </select>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Filter className="h-4 w-4" />
                    </button>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg mr-4 ${
                          transaction.type === "earning" ? "bg-green-50" : "bg-blue-50"
                        }`}>
                          {transaction.type === "earning" ? (
                            <ArrowDownLeft className="h-5 w-5 text-green-500" />
                          ) : (
                            <ArrowUpRight className="h-5 w-5 text-blue-500" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{transaction.description}</p>
                          <p className="text-sm text-gray-600">{transaction.date}</p>
                          {transaction.campaign && (
                            <p className="text-xs text-gray-500">Campaign: {transaction.campaign}</p>
                          )}
                          {transaction.reference && (
                            <p className="text-xs text-gray-500">Ref: {transaction.reference}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-semibold ${
                          transaction.type === "earning" ? "text-green-600" : "text-blue-600"
                        }`}>
                          {transaction.amount}
                        </p>
                        <div className="flex items-center justify-end mt-1">
                          {getStatusIcon(transaction.status)}
                          <span className={`ml-1 text-xs px-2 py-1 rounded-full ${getStatusColor(transaction.status)}`}>
                            {transaction.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "methods" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
                  <button className="bg-primary-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-primary-600 transition-colors">
                    Add New Method
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <CreditCard className="h-6 w-6 text-gray-400 mr-3" />
                          <div>
                            <p className="font-semibold text-gray-900">{method.name}</p>
                            <p className="text-gray-600">{method.details}</p>
                          </div>
                        </div>
                        {method.isDefault && (
                          <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs font-medium">
                            Default
                          </span>
                        )}
                      </div>
                      <div className="flex space-x-2">
                        <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-gray-200">
                          Edit
                        </button>
                        {!method.isDefault && (
                          <button className="flex-1 bg-primary-50 text-primary-600 py-2 px-3 rounded-lg text-sm font-medium hover:bg-primary-100">
                            Set Default
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "analytics" && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Earnings Analytics</h3>
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Earnings analytics and charts coming soon...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}