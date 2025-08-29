import React, { useEffect, useState } from "react";
import ArtistCard from "../components/ArtistCard";
import { ChevronDown, Search } from "lucide-react";
import { Input } from "../components/ui/input";

const categories = [
  { id: "All", name: "All Categories" },
  { id: "Sketch", name: "Sketch" },
  { id: "Digital", name: "Digital" },
  { id: "Mural", name: "Mural" },
  { id: "Mixed Media", name: "Mixed Media" },
  { id: "Music", name: "Music" },
  { id: "Illustration", name: "Illustration" },
];

export default function BrowseArtistPage() {
  const [artists, setArtists] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("rank");

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=12&nat=us,gb,in")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.results.map((u, i) => ({
          id: u.login.uuid,
          name: `${u.name.first} ${u.name.last}`,
          username: u.login.username,
          image: u.picture.large,
          location: `${u.location.city}, ${u.location.country}`,
          followers: Math.floor(Math.random() * 5000) + 100,
          rating: (Math.random() * 2 + 3).toFixed(1),
          artworksCount: Math.floor(Math.random() * 200) + 10,
          rank: i + 1,
          category: categories[(i % (categories.length - 1)) + 1].id,
        }));
        setArtists(formatted);
      })
      .catch(console.error);
  }, []);

  const filteredArtists = artists
    .filter(
      (artist) =>
        (selectedCategory === "All" || artist.category === selectedCategory) &&
        (artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          artist.username.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "rank":
          return a.rank - b.rank;
        case "rating":
          return b.rating - a.rating;
        case "followers":
          return b.followers - a.followers;
        case "artworks":
          return b.artworksCount - a.artworksCount;
        default:
          return a.rank - b.rank;
      }
    });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-32">
      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Filters and Search */}
        <div className="backdrop-blur-md bg-white/40 border border-white/50 rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex flex-wrap gap-4 items-center">
            {/* Search Input */}
            <div className="flex-1 min-w-[250px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 backdrop-blur-sm bg-white/30 border-white/40"
                />
              </div>
            </div>

            {/* Category Dropdown */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none backdrop-blur-sm bg-white/30 border border-white/40 rounded-xl px-4 py-2 pr-8 text-gray-700 focus:border-purple-400 focus:ring-purple-200/50 focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-gray-700">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none backdrop-blur-sm bg-white/30 border border-white/40 rounded-xl px-4 py-2 pr-8 text-gray-700 focus:border-purple-400 focus:ring-purple-200/50 focus:outline-none"
                >
                  <option value="rank">Monthly Rank</option>
                  <option value="rating">Customer Rating</option>
                  <option value="followers">Followers</option>
                  <option value="artworks">Artworks</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Artist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArtists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>

        {filteredArtists.length === 0 && (
          <div className="text-center text-gray-600 mt-10">
            No matching artists found.
          </div>
        )}
      </div>
    </div>
  );
}
