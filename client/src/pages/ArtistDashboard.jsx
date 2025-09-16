import React from "react";
import { useState } from "react";
import {
  Briefcase,
  MessageCircle,
  Star,
  TrendingUp,
  Eye,
  Heart,
  DollarSign,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Upload,
  Edit3,
  Trash2,
  MoreHorizontal,
  Bell,
  User,
  Image,
  ShoppingBag,
  BarChart3,
  Settings,
  Plus,
  Filter,
  Search,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
// import { ReviewsPage } from "./ReviewsPage";

// Mock Data
const mockCommissions = [
  {
    id: "1",
    customerName: "Sarah Johnson",
    customerAvatar:
      "https://images.unsplash.com/photo-1494790108755-2616b04bf0ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc1NTI1OTQzMXww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Family Portrait Commission",
    medium: "Oil Paint",
    size: "A2",
    heads: 4,
    price: 850,
    status: "pending",
    requestDate: "2024-01-15",
    deadline: "2024-02-15",
    description:
      "Looking for a beautiful family portrait with warm colors and traditional style.",
  },
  {
    id: "2",
    customerName: "Michael Chen",
    customerAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTUyNTk0MzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Pet Portrait - Golden Retriever",
    medium: "Watercolor",
    size: "A3",
    heads: 1,
    price: 450,
    status: "in_progress",
    requestDate: "2024-01-10",
    deadline: "2024-02-01",
    description:
      "Watercolor portrait of my beloved Golden Retriever, Max. Please capture his playful personality.",
  },
  {
    id: "3",
    customerName: "Emily Rodriguez",
    customerAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhY2V8ZW58MXx8fHwxNzU1MjU5NDMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Abstract Wedding Gift",
    medium: "Canvas",
    size: "A1",
    heads: 2,
    price: 1200,
    status: "completed",
    requestDate: "2023-12-20",
    deadline: "2024-01-20",
    description:
      "Abstract representation of love and unity for wedding anniversary gift.",
  },
];
const mockStats = {
  totalEarnings: 15670,
  monthlyEarnings: 3420,
  totalOrders: 234,
  pendingOrders: 8,
  completedOrders: 226,
  averageRating: 4.9,
  totalReviews: 156,
  profileViews: 2840,
  totalLikes: 1890,
  portfolioItems: 67,
};

const mockNotifications = [
  {
    id: "1",
    type: "commission",
    message: "New commission request from Sarah Johnson",
    time: "2 minutes ago",
    unread: true,
  },
  {
    id: "2",
    type: "payment",
    message: "Payment received for Pet Portrait commission",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: "3",
    type: "review",
    message: "New 5-star review from Michael Chen",
    time: "3 hours ago",
    unread: false,
  },
  {
    id: "4",
    type: "message",
    message: "New message from Emily Rodriguez",
    time: "5 hours ago",
    unread: false,
  },
];

export function ArtistDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedCommission, setSelectedCommission] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-gradient-to-r from-yellow-400 to-orange-400";
      case "in_progress":
        return "bg-gradient-to-r from-blue-400 to-indigo-400";
      case "completed":
        return "bg-gradient-to-r from-green-400 to-emerald-400";
      case "cancelled":
        return "bg-gradient-to-r from-red-400 to-pink-400";
      default:
        return "bg-gradient-to-r from-gray-400 to-gray-500";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return Clock;
      case "in_progress":
        return Edit3;
      case "completed":
        return CheckCircle;
      case "cancelled":
        return XCircle;
      default:
        return Clock;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24">
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl text-gray-900 mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Artist Dashboard
            </h1>
            <p className="text-lg text-gray-700">
              Manage your commissions, portfolio, and earnings
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/30 text-gray-700 rounded-xl"
            >
              <Bell className="w-4 h-4 mr-2" />
              Notifications
              <Badge className="ml-2 bg-red-500 text-white">4</Badge>
            </Button>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl shadow-lg">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7 backdrop-blur-sm bg-white/30 border border-white/40 rounded-2xl p-1 mb-8">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-white/40 rounded-xl"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="commissions"
              className="data-[state=active]:bg-white/40 rounded-xl"
            >
              <Briefcase className="w-4 h-4 mr-2" />
              Commissions
            </TabsTrigger>
            <TabsTrigger
              value="portfolio"
              className="data-[state=active]:bg-white/40 rounded-xl"
            >
              <Image className="w-4 h-4 mr-2" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger
              value="sales"
              className="data-[state=active]:bg-white/40 rounded-xl"
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Sales
            </TabsTrigger>
            <TabsTrigger
              value="reviews"
              className="data-[state=active]:bg-white/40 rounded-xl"
            >
              <Star className="w-4 h-4 mr-2" />
              Reviews
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="data-[state=active]:bg-white/40 rounded-xl"
            >
              <User className="w-4 h-4 mr-2" />
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="data-[state=active]:bg-white/40 rounded-xl"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Earnings
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    ${mockStats.totalEarnings.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="inline-flex items-center text-green-600">
                      <ArrowUpRight className="w-3 h-3 mr-1" />
                      +12.5%
                    </span>
                    from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Active Orders
                  </CardTitle>
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">
                    {mockStats.pendingOrders}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {mockStats.totalOrders} total orders completed
                  </p>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Average Rating
                  </CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">
                    {mockStats.averageRating}★
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Based on {mockStats.totalReviews} reviews
                  </p>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Profile Views
                  </CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">
                    {mockStats.profileViews.toLocaleString()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="inline-flex items-center text-green-600">
                      <ArrowUpRight className="w-3 h-3 mr-1" />
                      +8.2%
                    </span>
                    from last week
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity & Notifications */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader>
                  <CardTitle>Recent Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="flex items-start space-x-3 p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl"
                    >
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          notification.unread ? "bg-blue-500" : "bg-gray-300"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start h-12 backdrop-blur-sm bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/30 text-gray-700 rounded-xl hover:bg-white/40">
                    <Upload className="w-4 h-4 mr-3" />
                    Upload New Artwork
                  </Button>
                  <Button className="w-full justify-start h-12 backdrop-blur-sm bg-gradient-to-r from-blue-500/20 to-indigo-500/20 border border-white/30 text-gray-700 rounded-xl hover:bg-white/40">
                    <Plus className="w-4 h-4 mr-3" />
                    Create New Listing
                  </Button>
                  <Button className="w-full justify-start h-12 backdrop-blur-sm bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-white/30 text-gray-700 rounded-xl hover:bg-white/40">
                    <MessageCircle className="w-4 h-4 mr-3" />
                    Check Messages
                  </Button>
                  <Button className="w-full justify-start h-12 backdrop-blur-sm bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-white/30 text-gray-700 rounded-xl hover:bg-white/40">
                    <Edit3 className="w-4 h-4 mr-3" />
                    Update Profile
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Commissions Tab */}
          <TabsContent value="commissions" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-gray-900 mb-2">
                  Commission Management
                </h2>
                <p className="text-gray-600">
                  Accept, decline, and manage your commission requests
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  placeholder="Search commissions..."
                  className="w-64 backdrop-blur-sm bg-white/30 border-white/40 rounded-xl"
                />
                <Button
                  variant="outline"
                  className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/40 text-gray-700 rounded-xl"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            <div className="grid gap-6">
              {mockCommissions.map((commission) => {
                const StatusIcon = getStatusIcon(commission.status);
                return (
                  <Card
                    key={commission.id}
                    className="backdrop-blur-sm bg-white/30 border border-white/40"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={commission.customerAvatar} />
                            <AvatarFallback>
                              {commission.customerName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">
                                {commission.title}
                              </h3>
                              <Badge
                                className={`${getStatusColor(
                                  commission.status
                                )} text-white capitalize`}
                              >
                                <StatusIcon className="w-3 h-3 mr-1" />
                                {commission.status.replace("_", " ")}
                              </Badge>
                            </div>
                            <p className="text-gray-700 mb-2">
                              by {commission.customerName}
                            </p>
                            <p className="text-sm text-gray-600 mb-3">
                              {commission.description}
                            </p>
                            <div className="flex items-center gap-6 text-sm text-gray-600">
                              <span>
                                {commission.medium} • {commission.size}
                              </span>
                              <span>
                                {commission.heads} subject
                                {commission.heads > 1 ? "s" : ""}
                              </span>
                              <span>Due: {commission.deadline}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-green-600 mb-2">
                            ${commission.price}
                          </div>
                          <div className="flex items-center gap-2">
                            {commission.status === "pending" && (
                              <>
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700 text-white rounded-lg"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-red-50 text-red-600 rounded-lg"
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Decline
                                </Button>
                              </>
                            )}
                            {commission.status === "in_progress" && (
                              <Button
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                              >
                                <MessageCircle className="w-4 h-4 mr-1" />
                                Chat
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/40 text-gray-700 rounded-lg"
                            >
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-gray-900 mb-2">
                  Portfolio Management
                </h2>
                <p className="text-gray-600">
                  Add, edit, and manage your showcased artworks
                </p>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl shadow-lg">
                <Plus className="w-4 h-4 mr-2" />
                Add New Artwork
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Add New Artwork Card */}
              <Card className="backdrop-blur-sm bg-white/20 border-2 border-dashed border-white/40 hover:bg-white/30 transition-all duration-300 cursor-pointer group">
                <CardContent className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Plus className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Add New Artwork
                  </h3>
                  <p className="text-sm text-gray-600">
                    Upload and showcase your latest creations
                  </p>
                </CardContent>
              </Card>

              {/* Existing Portfolio Items would go here */}
            </div>
          </TabsContent>

          {/* Sales Tab */}
          <TabsContent value="sales" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl text-gray-900 mb-2">Art for Sale</h2>
                <p className="text-gray-600">
                  Manage your pre-made artworks and track sales
                </p>
              </div>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl shadow-lg">
                <Plus className="w-4 h-4 mr-2" />
                List New Artwork
              </Button>
            </div>

            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-8 text-center">
              <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl text-gray-900 mb-2">No Artworks Listed</h3>
              <p className="text-gray-600 mb-6">
                Start by listing your pre-made artworks for sale
              </p>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl shadow-lg">
                List Your First Artwork
              </Button>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <div className="mb-6">
              <h2 className="text-2xl text-gray-900 mb-2">Customer Reviews</h2>
              <p className="text-gray-600">
                View and manage reviews from your customers
              </p>
            </div>
            {/* <ReviewsPage /> */}
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
              <CardHeader>
                <CardTitle>Profile Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-white p-1">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1488274319148-051ed60a9404?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwb3J0cmFpdCUyMGNyZWF0aXZlfGVufDF8fHx8MTc1NTE1ODM0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    <Button
                      size="sm"
                      className="absolute -bottom-1 -right-1 rounded-full w-8 h-8 p-0 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                    >
                      <Edit3 className="w-3 h-3" />
                    </Button>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      Marina Rodriguez
                    </h3>
                    <p className="text-gray-600">
                      Abstract Artist • Barcelona, Spain
                    </p>
                    <Badge className="mt-1 bg-gradient-to-r from-blue-400 to-indigo-400 text-white">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      Verified Artist
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm font-medium text-gray-900 mb-2 block">
                      Artist Name
                    </Label>
                    <Input
                      defaultValue="Marina Rodriguez"
                      className="backdrop-blur-sm bg-white/20 border-white/30 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-900 mb-2 block">
                      Location
                    </Label>
                    <Input
                      defaultValue="Barcelona, Spain"
                      className="backdrop-blur-sm bg-white/20 border-white/30 rounded-xl"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-900 mb-2 block">
                    Bio
                  </Label>
                  <Textarea
                    defaultValue="Contemporary artist exploring the boundaries between abstract and reality through vibrant colors and bold compositions. My work reflects the emotions and energy of modern life."
                    className="backdrop-blur-sm bg-white/20 border-white/30 rounded-xl resize-none"
                    rows={4}
                  />
                </div>

                <div className="flex justify-end space-x-3">
                  <Button
                    variant="outline"
                    className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/40 text-gray-700 rounded-xl"
                  >
                    Cancel
                  </Button>
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl shadow-lg">
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Revenue Growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    ${mockStats.monthlyEarnings}
                  </div>
                  <div className="text-sm text-gray-600">This month</div>
                  <div className="flex items-center text-green-600 text-sm mt-2">
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    +15.3% from last month
                  </div>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Profile Engagement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {mockStats.profileViews}
                  </div>
                  <div className="text-sm text-gray-600">Total views</div>
                  <div className="flex items-center text-purple-600 text-sm mt-2">
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    +8.2% from last week
                  </div>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="w-5 h-5" />
                    Customer Satisfaction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-600 mb-2">
                    {mockStats.averageRating}★
                  </div>
                  <div className="text-sm text-gray-600">
                    {mockStats.totalReviews} reviews
                  </div>
                  <div className="flex items-center text-green-600 text-sm mt-2">
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    Excellent rating
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="backdrop-blur-sm bg-white/30 border border-white/40">
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl p-8 text-center">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl text-gray-900 mb-2">
                    Analytics Coming Soon
                  </h3>
                  <p className="text-gray-600">
                    Detailed charts and insights will be available here
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
