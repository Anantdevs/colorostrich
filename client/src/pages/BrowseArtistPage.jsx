// src/pages/BrowseArtistPage.jsx
import React, { useState } from "react";
import ArtistCard from "../components/ArtistCard";
import { ChevronDown, Search } from "lucide-react";
import { Input } from "../components/ui/input";
import { useDebounce } from "../hooks/useDebounce.js";
import { useArtists } from "../hooks/useArtists.js";
import { Link } from "react-router-dom";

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
  // pagination + filters locally controlled (sent to backend)
  const [page, setPage] = useState(1);
  const [limit] = useState(12);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("rank");

  // debounce the search input so we only query after user stops typing
  const debouncedSearch = useDebounce(searchQuery, 400);

  // convert "All" to empty string so backend doesn't filter category
  const categoryForQuery = selectedCategory === "All" ? "" : selectedCategory;
  // map client sort names to backend fields if needed (adjust mapping if backend uses different names)
  const sortForQuery = sortBy; // assuming backend `sort` accepts same keys; adjust mapping if necessary

  // call React Query hook. It returns data and status flags.
  const { data, isLoading, isError, error, isFetching } = useArtists({
    page,
    limit,
    search: debouncedSearch,
    category: categoryForQuery,
    sort: sortForQuery,
  });

  const artists = data?.items || [];
  const total = data?.total || 0;
  const lastPage = Math.max(1, Math.ceil(total / limit));

  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, categoryForQuery, sortForQuery]);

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
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: limit }).map((_, i) => (
              <div
                key={i}
                className="p-4 border rounded-lg animate-pulse bg-white/5 h-40"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="text-red-500">
            {String(
              error?.response?.data?.message ??
                error?.message ??
                error ??
                "Failed to load artists"
            )}
            <button
              onClick={() => window.location.reload()}
              className="ml-3 underline"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {artists.length === 0 ? (
                <div className="col-span-full text-center text-gray-400">
                  No artists found.
                </div>
              ) : (
                artists.map((artist) => (
                  <Link
                    key={artist._id || artist.id}
                    to={`/artists/${artist._id || artist.id}`}
                  >
                    <ArtistCard artist={artist} />
                  </Link>
                ))
              )}
            </div>

            {/* pagination */}
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="px-3 py-1 rounded border disabled:opacity-50"
              >
                Prev
              </button>

              <div>
                Page {page} {total ? `of ${lastPage}` : ""}
                {isFetching && (
                  <span className="ml-2 text-sm text-gray-400">
                    (loading...)
                  </span>
                )}
              </div>

              <button
                onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
                disabled={page >= lastPage}
                className="px-3 py-1 rounded border disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
