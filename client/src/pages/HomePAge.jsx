import React from "react";
import { useState } from "react";
import {
  Search,
  Filter,
  ChevronRight,
  BookOpen,
  ShoppingCart,
  Star,
  Users,
  Clock,
  Play,
  ArrowRight,
  Palette,
  GraduationCap,
  Package,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { HeroSection } from "../components/HeroSection";
import { CategoriesFilter } from "../components/CategoriesFilter";
import { ArtworkCard } from "../components/ArtworkCard";
import ArtistCard from "../components/ArtistCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const featuredCourses = [
  {
    id: "1",
    title: "Watercolor Landscapes for Beginners",
    instructor: "Marina Rodriguez",
    instructorAvatar:
      "https://images.unsplash.com/photo-1488274319148-051ed60a9404?...",
    price: 89,
    originalPrice: 120,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?...",
    duration: "8 weeks",
    level: "Beginner",
    medium: "Watercolor",
    description:
      "Learn the fundamentals of watercolor painting with beautiful landscape techniques.",
    rating: 4.8,
    students: 1250,
    lessons: 24,
    category: "Painting",
    featured: true,
  },
  {
    id: "2",
    title: "Digital Portrait Mastery",
    instructor: "Alex Turner",
    instructorAvatar:
      "https://images.unsplash.com/photo-1593443320566-1fcb1a3d2ca5?...",
    price: 149,
    originalPrice: 199,
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?...",
    duration: "12 weeks",
    level: "Intermediate",
    medium: "Digital",
    description:
      "Master digital portrait painting techniques using professional software.",
    rating: 4.9,
    students: 890,
    lessons: 36,
    category: "Digital Art",
  },
  {
    id: "3",
    title: "Oil Painting Fundamentals",
    instructor: "David Chen",
    instructorAvatar:
      "https://images.unsplash.com/photo-1600447766334-36a93f35a21d?...",
    price: 129,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?...",
    duration: "10 weeks",
    level: "Beginner",
    medium: "Oil Paint",
    description:
      "Traditional oil painting techniques from mixing colors to finishing touches.",
    rating: 4.7,
    students: 756,
    lessons: 30,
    category: "Painting",
  },
];

const featuredStationery = [
  {
    id: "1",
    name: "Professional Watercolor Set - 24 Colors",
    price: 45.99,
    originalPrice: 59.99,
    images: [
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?...",
    ],
    category: "Paint",
    subcategory: "Watercolor",
    brand: "ArtMaster Pro",
    inStock: true,
    stockCount: 25,
    description:
      "24-color professional watercolor paint set with premium pigments",
    specifications: {
      Colors: "24",
      Type: "Watercolor",
      Size: "12ml tubes",
      Quality: "Professional Grade",
    },
    features: [
      "Premium pigments",
      "Lightfast colors",
      "Smooth application",
      "Professional quality",
    ],
    rating: 4.8,
    reviewCount: 127,
    tags: ["watercolor", "paint", "professional", "beginner-friendly"],
  },
  {
    id: "2",
    name: "Professional Brush Set - 12 Pieces",
    price: 28.5,
    originalPrice: 35.0,
    images: [
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?...",
    ],
    category: "Brushes",
    subcategory: "Synthetic",
    brand: "BrushCraft",
    inStock: true,
    stockCount: 18,
    description: "12-piece synthetic brush set for all painting techniques",
    specifications: {
      Pieces: "12",
      Material: "Synthetic",
      Sizes: "Assorted",
      Handle: "Wooden",
    },
    features: [
      "Durable synthetic bristles",
      "Comfortable grip",
      "Multiple sizes",
      "Easy to clean",
    ],
    rating: 4.6,
    reviewCount: 89,
    tags: ["brushes", "synthetic", "painting", "versatile"],
  },
  {
    id: "3",
    name: "Premium Sketch Pad A4 - 180gsm",
    price: 12.99,
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?...",
    ],
    category: "Paper",
    subcategory: "Sketch Pads",
    brand: "PaperPlus",
    inStock: true,
    stockCount: 42,
    description: "180gsm premium drawing paper, 50 sheets",
    specifications: {
      Weight: "180gsm",
      Size: "A4",
      Sheets: "50",
      Texture: "Medium",
    },
    features: [
      "Acid-free paper",
      "Smooth texture",
      "Bleed-resistant",
      "Spiral bound",
    ],
    rating: 4.7,
    reviewCount: 156,
    tags: ["paper", "sketch", "drawing", "high-quality"],
  },
  {
    id: "4",
    name: "Canvas Board Pack - 10 Pieces",
    price: 19.99,
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?...",
    ],
    category: "Canvas",
    subcategory: "Boards",
    brand: "CanvasCraft",
    inStock: true,
    stockCount: 15,
    description:
      "10 premium canvas boards 16x20 inches, primed and ready for painting",
    specifications: {
      Size: "16x20 inches",
      Quantity: "10 pieces",
      Surface: "Primed",
      Weight: "300gsm",
    },
    features: [
      "Pre-primed surface",
      "Acid-free",
      "Professional quality",
      "Ready to paint",
    ],
    rating: 4.4,
    reviewCount: 92,
    tags: ["canvas", "boards", "painting", "primed"],
  },
];

export default function HomePage({
  selectedCategory,
  onCategoryChange,
  filteredArtworks = [], // fallback to empty array
  mockArtists = [], // add fallback
  onAuthClick,
  onAddToCart,
  onPageChange,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Hero Section */}
      <HeroSection onAuthClick={onAuthClick} />

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        {/* Categories */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Explore Categories
            </h2>
            <p className="text-lg text-gray-600">
              Find artworks that speak to your style and preferences
            </p>
          </div>

          <CategoriesFilter
            selectedCategory={selectedCategory}
            onCategoryChange={onCategoryChange}
          />
        </section>

        {/* Featured Artworks */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl text-gray-900 mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Featured Artworks
              </h2>
              <p className="text-lg text-gray-600">
                Discover extraordinary pieces from talented artists
              </p>
            </div>
            <Button
              onClick={() => onPageChange?.("explore")}
              variant="outline"
              className="backdrop-blur-sm bg-white/40 border-white/60 text-gray-700 hover:bg-white/60 rounded-xl"
            >
              View All
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredArtworks?.slice(0, 8).map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl text-gray-900 mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Featured Artists
              </h2>
              <p className="text-lg text-gray-600">
                Meet the creative minds behind stunning artworks
              </p>
            </div>
            <Button
              onClick={() => onPageChange?.("browse-artists")}
              variant="outline"
              className="backdrop-blur-sm bg-white/40 border-white/60 text-gray-700 hover:bg-white/60 rounded-xl"
            >
              Browse All Artists
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mockArtists.slice(0, 8).map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        </section>

        {/* Featured Courses Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl text-gray-900 mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                <GraduationCap className="inline-block w-8 h-8 mr-3 mb-1" />
                Featured Courses
              </h2>
              <p className="text-lg text-gray-600">
                Learn from professional artists and master new techniques
              </p>
            </div>
            <Button
              onClick={() => onPageChange?.("courses")}
              variant="outline"
              className="backdrop-blur-sm bg-white/40 border-white/60 text-gray-700 hover:bg-white/60 rounded-xl"
            >
              View All Courses
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <Card
                key={course.id}
                className="backdrop-blur-md bg-white/40 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative">
                  <div className="aspect-video overflow-hidden">
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  {course.featured && (
                    <Badge className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      Featured
                    </Badge>
                  )}
                </div>

                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {course.title}
                    </h3>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-full overflow-hidden">
                        <ImageWithFallback
                          src={course.instructorAvatar}
                          alt={course.instructor}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-sm text-gray-600">
                        {course.instructor}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="outline" className="bg-white/50">
                        {course.level}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-purple-600">
                        ${course.price}
                      </span>
                      {course.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${course.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button
                      onClick={() => onAddToCart?.(course, "course")}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl"
                    >
                      <BookOpen className="w-4 h-4 mr-1" />
                      Enroll
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Art Supplies Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-4xl text-gray-900 mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                <Package className="inline-block w-8 h-8 mr-3 mb-1" />
                Premium Art Supplies
              </h2>
              <p className="text-lg text-gray-600">
                Professional quality materials for every creative project
              </p>
            </div>
            <Button
              onClick={() => onPageChange?.("stationery")}
              variant="outline"
              className="backdrop-blur-sm bg-white/40 border-white/60 text-gray-700 hover:bg-white/60 rounded-xl"
            >
              Shop All Supplies
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredStationery.map((item) => (
              <Card
                key={item.id}
                className="backdrop-blur-md bg-white/40 border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => onPageChange?.(`stationery-detail/${item.id}`)}
              >
                <div className="relative">
                  <div className="aspect-square overflow-hidden">
                    <ImageWithFallback
                      src={item.images[0]}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  {item.originalPrice && (
                    <Badge className="absolute top-3 left-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                      Save ${(item.originalPrice - item.price).toFixed(2)}
                    </Badge>
                  )}
                  <div className="absolute top-3 right-3">
                    <div className="backdrop-blur-sm bg-white/80 rounded-full px-2 py-1 text-xs font-semibold">
                      {item.stockCount} left
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <div className="mb-3">
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 text-sm">
                      {item.name}
                    </h3>

                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-gray-600">
                        {item.brand}
                      </span>
                      <Badge variant="outline" className="bg-white/50 text-xs">
                        {item.category}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-gray-600">
                          {item.rating}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        ({item.reviewCount})
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-purple-600">
                        ${item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs text-gray-500 line-through">
                          ${item.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart?.(item, "stationery");
                      }}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg h-8 px-3"
                    >
                      <ShoppingCart className="w-3 h-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="text-center">
          <div className="backdrop-blur-md bg-white/30 border border-white/50 rounded-3xl p-12 shadow-2xl">
            <Palette className="w-16 h-16 text-purple-600 mx-auto mb-6" />
            <h2 className="text-4xl text-gray-900 mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Ready to Create?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join our community of artists, learn new skills, and bring your
              creative vision to life with premium supplies and expert guidance.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                onClick={() => onPageChange?.("courses")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl h-12 px-8 shadow-lg"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Start Learning
              </Button>
              <Button
                onClick={() => onPageChange?.("stationery")}
                variant="outline"
                className="backdrop-blur-sm bg-white/40 border-white/60 text-gray-700 hover:bg-white/60 rounded-xl h-12 px-8"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Shop Supplies
              </Button>
              <Button
                onClick={() => onPageChange?.("browse-artists")}
                variant="outline"
                className="backdrop-blur-sm bg-white/40 border-white/60 text-gray-700 hover:bg-white/60 rounded-xl h-12 px-8"
              >
                Find Artists
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
