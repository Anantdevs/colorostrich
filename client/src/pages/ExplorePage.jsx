import React, { useState } from "react";
import { Heart, Eye, Star, User } from "lucide-react";
import { ArtworkDetailModal } from "./ArtworkDetailModal";

// Mock artwork data
const imageUrls = [
  "https://images.unsplash.com/photo-1717758220144-aae8c59dbd7d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1679485205984-4ce35c32b2d6?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1705599773422-c1066356f801?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1575995874161-325b260c9b1c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1564387964788-573370385f7b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1628522994788-53bc1b1502c5?auto=format&fit=crop&w=600&q=80",
];

// Generate mock artworks
const generateArtworks = (count) =>
  Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    title: `Artwork ${index + 1}`,
    artist: `Artist ${index + 1}`,
    price: (Math.random() * 3000 + 500).toFixed(0),
    category: [
      "Portrait",
      "Landscape",
      "Abstract",
      "Digital",
      "Wildlife",
      "Nature",
    ][index % 6],
    likes: Math.floor(Math.random() * 500) + 100,
    views: Math.floor(Math.random() * 3000) + 500,
    rating: (Math.random() * (5 - 4.2) + 4.2).toFixed(1),
    image: imageUrls[index % imageUrls.length],
    tags: ["portrait", "digital", "modern", "colorful"].slice(
      0,
      (index % 4) + 1
    ), // add tags for related logic
  }));

// Card Component
const PinterestCard = ({ artwork, columnIndex, cardIndex, onClick }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(artwork.likes);

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikes((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const floatingDirection =
    columnIndex % 2 === 0 ? "hover:-translate-y-3" : "hover:translate-y-3";

  return (
    <div
      onClick={onClick}
      className={`relative group backdrop-blur-xl bg-white/20 border border-white/30 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer mb-6 ${floatingDirection} transform-gpu`}
      style={{ animationDelay: `${cardIndex * 0.1}s` }}
    >
      {/* Image */}
      <div className="aspect-square overflow-hidden rounded-t-2xl">
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Like Button */}
      <button
        onClick={handleLike}
        className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-md border border-white/30 flex items-center justify-center transition-all duration-300 transform ${
          isLiked
            ? "bg-red-500/90 text-white scale-110 shadow-lg"
            : "bg-white/20 text-white hover:bg-white/30 hover:scale-110"
        }`}
      >
        <Heart
          className={`w-5 h-5 transition-all duration-300 ${
            isLiked ? "fill-current scale-110" : ""
          }`}
        />
      </button>

      {/* Category Badge */}
      <div className="absolute top-4 left-4">
        <div className="backdrop-blur-md bg-gradient-to-r from-purple-500/80 to-pink-500/80 border border-white/20 rounded-full px-3 py-1 text-xs font-medium text-white shadow-lg">
          {artwork.category}
        </div>
      </div>

      {/* Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white rounded-b-2xl">
        <h3 className="font-semibold mb-1 text-sm line-clamp-1">
          {artwork.title}
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <User className="w-3 h-3 text-white/80" />
          <span className="text-xs text-white/80">{artwork.artist}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Heart
                className={`w-3 h-3 ${
                  isLiked ? "text-red-400" : "text-white/80"
                }`}
              />
              <span>{likes}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3 h-3 text-white/80" />
              <span>{artwork.views}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span>{artwork.rating}</span>
            </div>
          </div>
          <span className="font-semibold text-white text-xs">
            ₹{artwork.price}
          </span>
        </div>
      </div>
    </div>
  );
};

// Main Pinterest Explore Page
export default function PinterestExplorePage() {
  const [artworks] = useState(generateArtworks(40));
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get related artworks by matching tags
  const getRelatedArtworks = (artwork) => {
    if (!artwork || !artwork.tags) return [];

    const related = artworks.filter((art) => {
      if (art.id === artwork.id) return false;
      if (!art.tags) return false;
      return art.tags.some((tag) => artwork.tags.includes(tag));
    });

    return related
      .map((art) => ({
        ...art,
        matchingTags: art.tags.filter((tag) => artwork.tags.includes(tag))
          .length,
      }))
      .sort((a, b) => b.matchingTags - a.matchingTags)
      .slice(0, 8);
  };

  const handleArtworkClick = (artwork) => {
    setSelectedArtwork(artwork);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedArtwork(null);
  };

  const handleRelatedArtworkSelect = (relatedArtwork) => {
    setSelectedArtwork(relatedArtwork);
  };

  // Infinite scroll illusion
  const infiniteArtworks = [...artworks, ...artworks, ...artworks];

  // Divide into 4 columns
  const columns = [[], [], [], []];
  infiniteArtworks.forEach((artwork, index) => {
    columns[index % 4].push(artwork);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 pt-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[calc(100vh-150px)] overflow-hidden">
          {columns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={`flex flex-col ${
                columnIndex % 2 === 0
                  ? "animate-scroll-up"
                  : "animate-scroll-down"
              }`}
              style={{
                animationDelay: `${-15 * columnIndex}s`,
              }}
            >
              {[...column, ...column].map((artwork, index) => (
                <PinterestCard
                  key={`col-${columnIndex}-${artwork.id}-${index}`}
                  artwork={artwork}
                  columnIndex={columnIndex}
                  cardIndex={index}
                  onClick={() => handleArtworkClick(artwork)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Gradient fade overlays */}
      <div className="fixed top-20 left-0 right-0 h-20 bg-gradient-to-b from-purple-50 to-transparent pointer-events-none z-10"></div>
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-purple-50 to-transparent pointer-events-none z-10"></div>

      {/* Modal */}
      {selectedArtwork && (
        <ArtworkDetailModal
          artwork={selectedArtwork}
          relatedArtworks={getRelatedArtworks(selectedArtwork)}
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onArtworkSelect={handleRelatedArtworkSelect}
        />
      )}
    </div>
  );
}
