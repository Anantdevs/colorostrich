import React from "react";
import { useState, useEffect } from "react";
import {
  X,
  Heart,
  Eye,
  Star,
  Share2,
  Download,
  ShoppingCart,
  User,
  Calendar,
  Palette,
  Ruler,
  Tag,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card, CardContent } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ArtworkDetailModal({
  artwork,
  relatedArtworks,
  isOpen,
  onClose,
  onArtworkSelect,
}) {
  const [isLiked, setIsLiked] = useState(artwork.isLiked);
  const [likes, setLikes] = useState(artwork.likes);

  useEffect(() => {
    setIsLiked(artwork.isLiked);
    setLikes(artwork.likes);
  }, [artwork]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const handleRelatedArtworkClick = (relatedArtwork) => {
    onArtworkSelect(relatedArtwork);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="h-full flex items-center justify-center p-4">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-7xl w-full h-[90vh] overflow-hidden border border-white/20">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200/50 backdrop-blur-sm bg-white/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <ImageWithFallback
                  src={
                    artwork.artistAvatar ||
                    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?..."
                  }
                  alt={artwork.artist}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  {artwork.artist}
                </h3>
                <p className="text-sm text-gray-600">Professional Artist</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full hover:bg-gray-100/50"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>

          <div className="flex h-[calc(100%-80px)]">
            {/* Left Side - Main Artwork Details */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="max-w-2xl mx-auto space-y-6">
                {/* Main Image */}
                <div className="relative group">
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                    <ImageWithFallback
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Floating Actions */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <Button
                      size="icon"
                      onClick={handleLike}
                      className={`rounded-full backdrop-blur-md border border-white/30 shadow-lg transition-all duration-300 ${
                        isLiked
                          ? "bg-red-500/90 text-white hover:bg-red-600/90"
                          : "bg-white/20 text-white hover:bg-white/30"
                      }`}
                    >
                      <Heart
                        className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`}
                      />
                    </Button>
                    <Button
                      size="icon"
                      className="rounded-full backdrop-blur-md bg-white/20 border border-white/30 text-white hover:bg-white/30 shadow-lg"
                    >
                      <Share2 className="w-5 h-5" />
                    </Button>
                    <Button
                      size="icon"
                      className="rounded-full backdrop-blur-md bg-white/20 border border-white/30 text-white hover:bg-white/30 shadow-lg"
                    >
                      <Download className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                {/* Artwork Info */}
                <div className="space-y-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {artwork.title}
                    </h1>
                    <p className="text-lg text-gray-600">
                      {artwork.description ||
                        "A beautiful artwork that captures the essence of creativity."}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <Heart
                        className={`w-4 h-4 ${
                          isLiked ? "text-red-500" : "text-gray-500"
                        }`}
                      />
                      <span className="font-medium">{likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-gray-500" />
                      <span className="font-medium">{artwork.views}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">
                        {artwork.rating || 4.8}
                      </span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <Palette className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-600">Medium</p>
                        <p className="font-semibold">
                          {artwork.medium || "Digital Art"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Ruler className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-600">Dimensions</p>
                        <p className="font-semibold">
                          {artwork.dimensions || "1920 x 1080 px"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-600">Year</p>
                        <p className="font-semibold">
                          {artwork.yearCreated || "2024"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Tag className="w-5 h-5 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-600">Category</p>
                        <p className="font-semibold">{artwork.category}</p>
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  {artwork.tags && artwork.tags.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {artwork.tags.map((tag, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="bg-gradient-to-r from-purple-100 to-pink-100 border-purple-200 text-purple-700 hover:from-purple-200 hover:to-pink-200"
                          >
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-4 pt-4">
                    <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl h-12 shadow-lg">
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Purchase - ${artwork.price}
                    </Button>
                    <Button
                      variant="outline"
                      className="px-6 rounded-xl border-purple-200 text-purple-700 hover:bg-purple-50"
                    >
                      <User className="w-5 h-5 mr-2" />
                      Contact Artist
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Related Artworks */}
            <div className="w-80 border-l border-gray-200/50 bg-gradient-to-b from-purple-50/50 to-pink-50/50 p-6 overflow-y-auto">
              <div className="space-y-4">
                <div className="sticky top-0 bg-gradient-to-b from-purple-50/50 to-transparent pb-4">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Related Artworks
                  </h3>
                  <p className="text-sm text-gray-600">
                    Based on similar tags and style
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {relatedArtworks.map((relatedArtwork) => (
                    <Card
                      key={relatedArtwork.id}
                      className="cursor-pointer group backdrop-blur-sm bg-white/40 border border-white/50 hover:shadow-lg transition-all duration-300 overflow-hidden"
                      onClick={() => handleRelatedArtworkClick(relatedArtwork)}
                    >
                      <div className="aspect-square overflow-hidden">
                        <ImageWithFallback
                          src={relatedArtwork.image}
                          alt={relatedArtwork.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-3">
                        <h4 className="font-medium text-sm text-gray-900 line-clamp-1 mb-1">
                          {relatedArtwork.title}
                        </h4>
                        <p className="text-xs text-gray-600 mb-2">
                          {relatedArtwork.artist}
                        </p>
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1">
                            <Heart className="w-3 h-3 text-gray-400" />
                            <span>{relatedArtwork.likes}</span>
                          </div>
                          <span className="font-semibold text-purple-600">
                            ${relatedArtwork.price}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {relatedArtworks.length === 0 && (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Palette className="w-8 h-8 text-purple-600" />
                    </div>
                    <p className="text-sm text-gray-600">
                      No related artworks found
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// export default ArtworkDetailModal;
