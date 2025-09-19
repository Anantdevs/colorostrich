// src/pages/ArtistProfilePage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import {
  Star,
  Users,
  Heart,
  Eye,
  Trophy,
  MapPin,
  Calendar,
  MessageCircle,
  UserPlus,
  Briefcase,
  Plus,
  Grid,
  ShoppingBag,
  Award,
  TrendingUp,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

import { useArtist } from "../hooks/useArtist.js";
import { useArtistProjects } from "../hooks/useArtistProjects.js"; // optional - if you added it

function getStatusColor(status) {
  switch (status) {
    case "available":
      return "bg-gradient-to-r from-green-400 to-emerald-400";
    case "sold":
      return "bg-gradient-to-r from-red-400 to-pink-400";
    case "commission":
      return "bg-gradient-to-r from-blue-400 to-indigo-400";
    case "showcase":
      return "bg-gradient-to-r from-purple-400 to-violet-400";
    default:
      return "bg-gradient-to-r from-gray-400 to-gray-500";
  }
}

const mockArtist = {
  id: "1",
  name: "Marina Rodriguez",
  location: "Barcelona, Spain",
  avatar:
    "https://images.unsplash.com/photo-1488274319148-051ed60a9404?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  coverImage:
    "https://images.unsplash.com/photo-1717758220144-aae8c59dbd7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  specialties: ["Abstract", "Oil Painting", "Mixed Media", "Contemporary"],
  rating: 4.9,
  followers: 2340,
  following: 567,
  totalLikes: 15670,
  totalViews: 89340,
  monthlyRank: 1,
  customerRating: 4.9,
  isVerified: true,
  joinedDate: "March 2020",
  bio: "Contemporary artist exploring the boundaries between abstract and reality through vibrant colors and bold compositions. My work reflects the emotions and energy of modern life, capturing moments of pure creativity and expression.",
  contestWins: 5,
  totalSales: 156000,
  completedOrders: 234,
  responseTime: "2 hours",
  languages: ["English", "Spanish", "French"],
  education: "MFA in Fine Arts, Barcelona Academy of Arts",
  awards: [
    "Best Contemporary Artist 2023",
    "Abstract Art Excellence Award",
    "International Art Contest Winner",
  ],
  contact: {
    email: "marina@colorostrich.com",
    phone: "+34 123 456 789",
    website: "marinaart.com",
    instagram: "@marina_art",
    twitter: "@marina_artist",
  },
};

const mockPortfolio = [
  {
    id: "1",
    title: "Abstract Symphony",
    price: 2500,
    image:
      "https://images.unsplash.com/photo-1717758220144-aae8c59dbd7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
    status: "sold",
    likes: 234,
  },
  {
    id: "2",
    title: "Vibrant Dreams",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1679485205984-4ce35c32b2d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
    status: "available",
    likes: 189,
  },
  // ... other mock items ...
];

export function ArtistProfilePage({ onHireClick }) {
  // routing + navigation
  const navigate = useNavigate();
  const { id } = useParams(); // expects route /artists/:id

  // UI state
  const [activeTab, setActiveTab] = useState("portfolio");
  const [filterStatus, setFilterStatus] = useState("all");

  // fetch artist via hook
  const {
    data: rawArtist,
    isLoading: artistLoading,
    isError: artistError,
    error: artistErrorObj,
    isFetching: artistFetching,
  } = useArtist(id);

  console.log("rawArtist data are " + rawArtist);

  // optional: fetch projects/portfolio if endpoint exists
  const {
    data: projectsData,
    isLoading: projectsLoading,
    isError: projectsError,
  } = useArtistProjects(id);

  // raw payload from React Query (may be undefined while loading)
  const rawPayload = rawArtist ?? {};

  // unwrap common wrappers if any
  const payload = rawPayload.data ?? rawPayload.artist ?? rawPayload;
  const raw = payload;
  // nested user object and stats object used by your API
  const user = payload.userId ?? payload.user ?? payload;
  const stats = payload.stats ?? {};

  // small helper to try multiple keys in order
  const pick = (sources, fallback) => {
    for (const s of sources) {
      // search user -> payload -> stats
      if (user && user[s] !== undefined && user[s] !== null) return user[s];
      if (payload && payload[s] !== undefined && payload[s] !== null)
        return payload[s];
      if (stats && stats[s] !== undefined && stats[s] !== null) return stats[s];
    }
    return fallback;
  };

  const artist = {
    id: payload._id ?? payload.id ?? user._id ?? user.id ?? mockArtist.id,

    // name is in user.name
    name: pick(["name", "fullName", "username"], mockArtist.name),

    username:
      pick(["username", "handle"], undefined) ??
      (pick(["name"], undefined)
        ? String(pick(["name"]))
            .split(" ")
            .join("")
            .toLowerCase()
        : undefined) ??
      mockArtist.name,

    // avatarUrl is the actual key from your log
    avatar:
      pick(
        ["avatarUrl", "avatar", "avatar_url", "image", "profilePic"],
        mockArtist.avatar
      ) ?? mockArtist.avatar,

    // coverImage fallbacks
    coverImage:
      pick(
        ["coverImage", "cover", "cover_url", "coverImageUrl"],
        mockArtist.coverImage
      ) ?? mockArtist.coverImage,

    // location
    location: pick(["location", "city", "country"], mockArtist.location),

    // specialties live on payload.specialties in your log
    specialties:
      Array.isArray(payload.specialties) && payload.specialties.length > 0
        ? payload.specialties
        : Array.isArray(user.specialties) && user.specialties.length > 0
        ? user.specialties
        : mockArtist.specialties,

    // rating is stats.rating per your log
    rating: Number(pick(["rating", "customerRating"], mockArtist.rating)),

    // followers: stats.followersCount
    followers: Number(
      pick(
        ["followers", "followersCount", "followers_count"],
        mockArtist.followers
      )
    ),

    // following - fallback to arrays/fields if present
    following: Number(
      pick(["following", "followingCount"], mockArtist.following) ?? 0
    ),

    // likes and views map from stats.likesCount etc.
    totalLikes: Number(
      pick(["totalLikes", "likesCount", "likes"], mockArtist.totalLikes)
    ),
    totalViews: Number(
      pick(["totalViews", "viewsCount", "views"], mockArtist.totalViews)
    ),

    // rank -> monthlyRank
    monthlyRank: Number(pick(["monthlyRank", "rank"], mockArtist.monthlyRank)),

    // customerRating from stats.rating
    customerRating: Number(
      pick(["customerRating", "rating"], mockArtist.customerRating)
    ),

    isVerified: pick(["isVerified", "verified"], mockArtist.isVerified),

    // joinedDate from createdAt if available
    joinedDate:
      payload.joinedDate ??
      (payload.createdAt
        ? new Date(payload.createdAt).toLocaleDateString()
        : undefined) ??
      (user.createdAt
        ? new Date(user.createdAt).toLocaleDateString()
        : undefined) ??
      mockArtist.joinedDate,

    bio: pick(["bio", "description"], mockArtist.bio),

    contestWins: Number(
      pick(["contestWins", "wins"], mockArtist.contestWins) ?? 0
    ),

    // salesCount -> totalSales
    totalSales: Number(
      pick(["totalSales", "salesCount"], mockArtist.totalSales)
    ),

    completedOrders: Number(
      pick(
        ["completedOrders", "ordersCompleted"],
        mockArtist.completedOrders
      ) ?? 0
    ),

    responseTime: pick(["responseTime"], mockArtist.responseTime),

    languages:
      Array.isArray(payload.languages) && payload.languages.length > 0
        ? payload.languages
        : Array.isArray(user.languages) && user.languages.length > 0
        ? user.languages
        : mockArtist.languages,

    education: pick(["education"], mockArtist.education),

    awards:
      Array.isArray(payload.awards) && payload.awards.length > 0
        ? payload.awards
        : 0,

    // contact may be in user.email / user.contact etc.
    contact: {
      email:
        pick(
          ["email", "contactEmail", "contact.email"],
          mockArtist.contact?.email
        ) ?? mockArtist.contact.email,
      phone:
        pick(
          ["phone", "contactPhone", "contact.phone"],
          mockArtist.contact?.phone
        ) ?? mockArtist.contact.phone,
      website:
        pick(
          ["website", "site", "url", "contact.website"],
          mockArtist.contact?.website
        ) ?? mockArtist.contact.website,
      instagram:
        pick(
          ["instagram", "social.instagram"],
          mockArtist.contact?.instagram
        ) ?? mockArtist.contact.instagram,
      twitter:
        pick(["twitter", "social.twitter"], mockArtist.contact?.twitter) ??
        mockArtist.contact.twitter,
    },

    // keep raw for debugging
    __raw: payload,
  };
  console.log("awards are+ ");

  // Portfolio: try projects endpoint -> artist.artworks -> fallback mockPortfolio

  const portfolio =
    projectsData?.items &&
    Array.isArray(projectsData.items) &&
    projectsData.items.length > 0
      ? projectsData.items
      : Array.isArray(raw.artworks) && raw.artworks.length > 0
      ? raw.artworks
      : mockPortfolio;

  // computed / safe values
  const followers = Number(artist.followers ?? 0);
  const following = Number(artist.following ?? 0);
  const totalLikes = Number(artist.totalLikes ?? 0);
  const totalViews = Number(artist.totalViews ?? 0);
  const monthlyRank = Number(artist.monthlyRank ?? 0);
  const customerRating = Number(artist.customerRating ?? 0);
  const completedOrders = Number(artist.completedOrders ?? 0);

  // filtered portfolio by status
  const filteredPortfolio = portfolio.filter(
    (item) =>
      filterStatus === "all" ||
      String(item.status ?? "available") === String(filterStatus)
  );

  // navigation for Hire action
  const qc = useQueryClient();

  const handleHireClick = async () => {
    // console.log("artisst id" + artist.id);
    try {
      qc.prefetchQuery({
        queryKey: ["artist", artist.id],
        queryFn: async () => {
          return await authFetch(`/api/artists/${artist.id}`, {
            method: "GET",
          });
        },
        staleTime: 1000 * 30,
      });
    } catch (err) {
      console.warn("prefetch artist failed", err);
    }

    navigate("/hire", { state: { artist } });
    if (typeof onHireClick === "function") onHireClick(artist.id);
  };

  // If artist fetch errored, show a subtle banner but keep rendering mock/merged data
  const showErrorBanner = Boolean(artistError);
  console.log("route id:", id);
  console.log("useArtist raw data:", rawArtist);
  console.log("projectsData:", projectsData);
  // Loading state: if artist is loading and no raw data, show a simple loader
  if (artistLoading && !rawArtist) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div>Loading artist profile…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24">
      {/* Cover */}
      <div className="relative h-64 overflow-hidden">
        <ImageWithFallback
          src={artist.coverImage}
          alt="Artist cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Rank Badge */}
        <div className="absolute top-6 left-6 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full px-4 py-2 shadow-lg backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            <span className="font-bold">Rank #{monthlyRank}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Error banner if fetch failed */}
        {showErrorBanner && (
          <div className="mb-4 p-3 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-700">
            Failed to fetch live artist data — showing mock/fallback values.
            Check server or network.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 -mt-16">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg relative z-10">
              {/* Avatar */}
              <div className="flex justify-center -mt-16 mb-4">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-6 border-white shadow-xl bg-white p-2">
                    <ImageWithFallback
                      src={artist.avatar}
                      alt={artist.name || "Artist"}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  {artist.isVerified && (
                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full p-2 border-4 border-white shadow-lg">
                      <Star className="w-4 h-4 text-white fill-current" />
                    </div>
                  )}
                </div>
              </div>

              {/* Basic Info */}
              <div className="text-center space-y-2 mb-6">
                <h1 className="text-2xl text-gray-900">{artist.name}</h1>
                <div className="flex items-center justify-center gap-1 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>{artist.location}</span>
                </div>
                <div className="flex items-center justify-center gap-1 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {artist.joinedDate}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 mb-6">
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl shadow-lg">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Follow
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={handleHireClick}
                    variant="outline"
                    className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/30 text-gray-700 rounded-xl"
                  >
                    <Briefcase className="w-4 h-4 mr-2" />
                    Hire
                  </Button>
                  <Button
                    variant="outline"
                    className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/30 text-gray-700 rounded-xl"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
                    <div className="font-bold text-gray-900">
                      {followers.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-600">Followers</div>
                  </div>
                  <div className="text-center p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
                    <div className="font-bold text-gray-900">{following}</div>
                    <div className="text-xs text-gray-600">Following</div>
                  </div>
                  <div className="text-center p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
                    <div className="font-bold text-gray-900">
                      {totalLikes.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-600">Likes</div>
                  </div>
                  <div className="text-center p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
                    <div className="font-bold text-gray-900">
                      {totalViews.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-600">Views</div>
                  </div>
                </div>

                {/* Rating */}
                <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-700">Customer Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-bold text-gray-900">
                        {customerRating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full"
                      style={{
                        width: `${(customerRating / 5) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="text-xs text-gray-600 mt-1">
                    Based on {completedOrders} orders
                  </div>
                </div>
              </div>
            </div>

            {/* Awards */}
            {Array.isArray(artist.awards) && artist.awards.length > 0 && (
              <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
                <h3 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" />
                  Awards & Recognition
                </h3>
                <div className="space-y-2">
                  {artist.awards.map((award, index) => (
                    <div
                      key={index}
                      className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-lg p-3"
                    >
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Trophy className="w-3 h-3 text-yellow-500" />
                        <span>{award}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact area (left intentionally minimal) */}
            <div className="space-y-3">
              {/* You may add contact buttons using artist.contact.* */}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-6 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-3xl text-gray-900 mb-2">
                    {artist.name ?? artist.username}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {(artist.specialties ?? []).map((specialty, index) => (
                      <Badge
                        key={index}
                        className="backdrop-blur-sm bg-purple-500/20 text-purple-700 border border-white/30"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {/* <div className="backdrop-blur-sm bg-green-500/20 border border-white/30 rounded-xl px-4 py-2">
                    {/* <div className="flex items-center gap-2 text-green-700">
                      <TrendingUp className="w-4 h-4" />
                      <span className="font-bold">
                        ${Number(artist.totalSales ?? 0).toLocaleString()}
                      </span>
                      <span className="text-xs">Total Sales</span>
                    </div> */}
                  {/* </div> */}
                </div>
              </div>

              {/* About Section */}
              <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-4">
                <h4 className="text-lg text-gray-900 mb-2">About</h4>
                <p className="text-gray-700 leading-relaxed mb-3">
                  {artist.bio ?? "No bio available."}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Education:</strong> {artist.education ?? "—"}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-sm text-gray-600">
                    <strong>Languages:</strong>
                  </span>
                  {(artist.languages ?? []).map((lang, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {lang}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Portfolio Section */}
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl shadow-lg overflow-hidden">
              <div className="p-6">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-2 backdrop-blur-sm bg-white/20 border border-white/30">
                    <TabsTrigger
                      value="portfolio"
                      className="data-[state=active]:bg-white/30"
                    >
                      <Grid className="w-4 h-4 mr-2" />
                      Portfolio
                    </TabsTrigger>
                    <TabsTrigger
                      value="for-sale"
                      className="data-[state=active]:bg-white/30"
                    >
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      For Sale
                    </TabsTrigger>
                  </TabsList>

                  <div className="flex flex-wrap gap-2 mt-4 mb-6">
                    {["all", "available", "sold", "commission", "showcase"].map(
                      (status) => (
                        <Button
                          key={status}
                          variant="ghost"
                          size="sm"
                          onClick={() => setFilterStatus(status)}
                          className={`
                          rounded-xl px-4 py-2 transition-all duration-300 capitalize
                          ${
                            filterStatus === status
                              ? "backdrop-blur-sm bg-purple-500/20 text-purple-700 border border-white/30"
                              : "backdrop-blur-sm bg-white/20 border border-white/20 text-gray-700 hover:bg-white/30"
                          }
                        `}
                        >
                          {status}
                        </Button>
                      )
                    )}
                  </div>

                  <TabsContent value="portfolio" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredPortfolio.map((item) => (
                        <div
                          key={item.id ?? item._id}
                          className="group relative"
                        >
                          <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                            <div className="relative">
                              <ImageWithFallback
                                src={item.image ?? item.imageUrl}
                                alt={item.title}
                                className="w-full h-48 object-cover"
                              />

                              {/* Status Badge */}
                              <div
                                className={`absolute top-3 right-3 ${getStatusColor(
                                  item.status
                                )} text-white text-xs px-2 py-1 rounded-full shadow-lg capitalize`}
                              >
                                {item.status}
                              </div>

                              {/* Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="absolute bottom-3 left-3 right-3">
                                  <div className="flex items-center justify-between text-white">
                                    <div className="flex items-center gap-1">
                                      <Heart className="w-4 h-4" />
                                      <span className="text-sm">
                                        {Number(item.likes ?? 0)}
                                      </span>
                                    </div>
                                    {item.status === "available" && (
                                      <Button
                                        size="sm"
                                        className="bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-lg"
                                      >
                                        View Details
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="p-4">
                              <h4 className="text-gray-900 mb-1 line-clamp-1">
                                {item.title}
                              </h4>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-600">
                                  {item.medium ?? "Oil on Canvas"}
                                </span>
                                {item.price != null && (
                                  <span className="font-bold text-gray-900">
                                    ${Number(item.price).toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}

                      {/* Add New Artwork Card (for artist view) */}
                      <div className="backdrop-blur-sm bg-white/10 border-2 border-dashed border-white/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-white/20 transition-all duration-300 cursor-pointer group">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                          <Plus className="w-8 h-8 text-purple-600" />
                        </div>
                        <h4 className="text-gray-700 mb-1">Add New Artwork</h4>
                        <p className="text-sm text-gray-600">
                          Upload your latest creation
                        </p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="for-sale" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredPortfolio
                        .filter((item) => item.status === "available")
                        .map((item) => (
                          <div
                            key={item.id ?? item._id}
                            className="group relative"
                          >
                            <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                              <div className="relative">
                                <ImageWithFallback
                                  src={item.image ?? item.imageUrl}
                                  alt={item.title}
                                  className="w-full h-48 object-cover"
                                />

                                <div className="absolute top-3 right-3 bg-gradient-to-r from-green-400 to-emerald-400 text-white text-xs px-2 py-1 rounded-full shadow-lg">
                                  Available
                                </div>
                              </div>

                              <div className="p-4">
                                <h4 className="text-gray-900 mb-2 line-clamp-1">
                                  {item.title}
                                </h4>
                                <div className="flex items-center justify-between mb-3">
                                  <span className="text-sm text-gray-600">
                                    {item.medium ?? "Oil on Canvas"}
                                  </span>
                                  <span className="font-bold text-gray-900">
                                    ${Number(item.price ?? 0).toLocaleString()}
                                  </span>
                                </div>
                                <Button
                                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl shadow-lg"
                                  size="sm"
                                >
                                  <ShoppingBag className="w-4 h-4 mr-2" />
                                  Add to Cart
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArtistProfilePage;
