import React from "react";
import { useState } from "react";
import {
  Search,
  Filter,
  ShoppingCart,
  Star,
  Clock,
  Users,
  PlayCircle,
  BookOpen,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const mockCourses = [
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
  // ...rest of the courses
];

const mockStationery = [
  {
    id: "1",
    name: "Professional Watercolor Set",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?...",
    category: "Paint",
    inStock: true,
    description: "24-color professional watercolor paint set",
  },
  {
    id: "2",
    name: "Sketch Pad A4",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?...",
    category: "Paper",
    inStock: true,
    description: "180gsm drawing paper, 50 sheets",
  },
  {
    id: "3",
    name: "Professional Brush Set",
    price: 28.5,
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?...",
    category: "Brushes",
    inStock: true,
    description: "12-piece synthetic brush set",
  },
  // ...rest of the items
];

export function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMedium, setSelectedMedium] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [stationerySearch, setStationerySearch] = useState("");

  const filteredCourses = mockCourses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMedium =
      selectedMedium === "all" ||
      course.medium.toLowerCase().includes(selectedMedium.toLowerCase());
    const matchesLevel =
      selectedLevel === "all" || course.level === selectedLevel;

    return matchesSearch && matchesMedium && matchesLevel;
  });

  const filteredStationery = mockStationery.filter((item) =>
    item.name.toLowerCase().includes(stationerySearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-24">
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex gap-8">
          {/* Courses Section */}
          <div className="flex-1">
            <div className="mb-8"></div>

            {/* Filters */}
            <div className="backdrop-blur-md  border border-white/50 rounded-2xl p-6 mb-8 shadow-lg">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex-1 min-w-[250px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 backdrop-blur-sm bg-white/30 border-white/40"
                    />
                  </div>
                </div>

                {/* Medium Filter */}
                <Select
                  value={selectedMedium}
                  onValueChange={setSelectedMedium}
                >
                  <SelectTrigger className="w-[140px]  border-white/40">
                    <SelectValue placeholder="Medium" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-gray-700 shadow-md rounded-lg">
                    <SelectItem value="all">All Mediums</SelectItem>
                    <SelectItem value="watercolor">Watercolor</SelectItem>
                    <SelectItem value="digital">Digital</SelectItem>
                    <SelectItem value="oil">Oil Paint</SelectItem>
                    <SelectItem value="pencil">Pencil</SelectItem>
                    <SelectItem value="clay">Clay</SelectItem>
                  </SelectContent>
                </Select>

                {/* Level Filter */}
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="w-[140px] border-white/40">
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-gray-700 shadow-md rounded-lg">
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Course Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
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
                    {course.featured && (
                      <Badge className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                        Featured
                      </Badge>
                    )}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <PlayCircle className="w-12 h-12 text-white" />
                    </div>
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
                          <BookOpen className="w-4 h-4" />
                          <span>{course.lessons} lessons</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-4">
                        <Badge variant="outline" className="bg-white/50">
                          {course.level}
                        </Badge>
                        <Badge variant="outline" className="bg-white/50">
                          {course.duration}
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
                      <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl">
                        Enroll Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Stationery Sidebar */}
          <div className="w-80 flex-shrink-0">
            <div className="backdrop-blur-md bg-white/40 border border-white/50 rounded-2xl shadow-xl sticky top-24">
              <div className="p-6 border-b border-white/30">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Art Supplies
                </h3>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search supplies..."
                    value={stationerySearch}
                    onChange={(e) => setStationerySearch(e.target.value)}
                    className="pl-10 backdrop-blur-sm bg-white/30 border-white/40 text-sm"
                  />
                </div>
              </div>

              <div className="p-4 max-h-[600px] overflow-y-auto">
                <div className="space-y-4">
                  {filteredStationery.map((item) => (
                    <div
                      key={item.id}
                      className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-xl p-4 hover:bg-white/40 transition-colors"
                    >
                      <div className="flex gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-white/50 flex-shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2">
                            {item.name}
                          </h4>
                          <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                            {item.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-purple-600">
                              ${item.price}
                            </span>
                            <Button
                              size="sm"
                              disabled={!item.inStock}
                              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg h-8 px-3 text-xs"
                            >
                              <ShoppingCart className="w-3 h-3 mr-1" />
                              {item.inStock ? "Add" : "Sold Out"}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default CoursesPage;
