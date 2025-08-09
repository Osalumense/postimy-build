"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { 
  Search, 
  Send, 
  Paperclip, 
  MoreVertical,
  Phone,
  Video,
  Star,
  Archive,
  Trash2
} from "lucide-react";

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(0);
  const [newMessage, setNewMessage] = useState("");

  const conversations = [
    {
      id: 1,
      name: "Nike Africa",
      avatar: "NA",
      lastMessage: "Thanks for the proposal! We'd like to move forward.",
      time: "2m ago",
      unread: 2,
      online: true,
      type: "brand"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      avatar: "SJ",
      lastMessage: "The campaign content looks great!",
      time: "1h ago",
      unread: 0,
      online: false,
      type: "creator"
    },
    {
      id: 3,
      name: "Coca-Cola Nigeria",
      avatar: "CN",
      lastMessage: "Can we schedule a call to discuss the details?",
      time: "3h ago",
      unread: 1,
      online: true,
      type: "brand"
    },
    {
      id: 4,
      name: "David Okafor",
      avatar: "DO",
      lastMessage: "I've submitted the final deliverables.",
      time: "1d ago",
      unread: 0,
      online: false,
      type: "creator"
    }
  ];

  const messages = [
    {
      id: 1,
      sender: "Nike Africa",
      content: "Hi! We saw your profile and we're interested in collaborating with you for our upcoming campaign.",
      time: "10:30 AM",
      isOwn: false
    },
    {
      id: 2,
      sender: "You",
      content: "Hello! Thank you for reaching out. I'd love to hear more about the campaign details.",
      time: "10:35 AM",
      isOwn: true
    },
    {
      id: 3,
      sender: "Nike Africa",
      content: "Great! We're launching a new line of running shoes and we need content creators to showcase them. The budget is ₦500,000 for a 3-post campaign.",
      time: "10:40 AM",
      isOwn: false
    },
    {
      id: 4,
      sender: "You",
      content: "That sounds perfect! I can create engaging content that aligns with your brand values. When do you need the deliverables?",
      time: "10:45 AM",
      isOwn: true
    },
    {
      id: 5,
      sender: "Nike Africa",
      content: "Thanks for the proposal! We'd like to move forward.",
      time: "11:20 AM",
      isOwn: false
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message
      setNewMessage("");
    }
  };

  return (
    <DashboardLayout userType="creator">
      <div className="h-[calc(100vh-4rem)] flex">
        {/* Conversations List */}
        <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-xl font-semibold text-gray-900 mb-4">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation, index) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedChat(index)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                  selectedChat === index ? "bg-primary-50 border-primary-200" : ""
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium text-white ${
                      conversation.type === "brand" ? "bg-blue-500" : "bg-green-500"
                    }`}>
                      {conversation.avatar}
                    </div>
                    {conversation.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {conversation.name}
                      </p>
                      <p className="text-xs text-gray-500">{conversation.time}</p>
                    </div>
                    <p className="text-sm text-gray-600 truncate mt-1">
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unread > 0 && (
                    <div className="bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {conversation.unread}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium text-white ${
                  conversations[selectedChat]?.type === "brand" ? "bg-blue-500" : "bg-green-500"
                }`}>
                  {conversations[selectedChat]?.avatar}
                </div>
                <div>
                  <h2 className="text-lg font-medium text-gray-900">
                    {conversations[selectedChat]?.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {conversations[selectedChat]?.online ? "Online" : "Last seen 2h ago"}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                  <Video className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                  <Star className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.isOwn
                      ? "bg-primary-500 text-white"
                      : "bg-white text-gray-900 border border-gray-200"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.isOwn ? "text-primary-100" : "text-gray-500"
                  }`}>
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Paperclip className="w-5 h-5" />
              </button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
              </div>
              <button
                onClick={handleSendMessage}
                className="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50"
                disabled={!newMessage.trim()}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}