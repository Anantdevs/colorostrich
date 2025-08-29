import { Heart, ShoppingCart, Eye, Star } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ArtworkCard({ artwork }) {
  return (
    <div className="group relative">
      <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <ImageWithFallback
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white text-sm">
                <Eye className="w-4 h-4" />
                <span>{artwork.views}</span>
              </div>
              <Button
                size="sm"
                className="backdrop-blur-sm bg-white/20 border border-white/30 hover:bg-white/30 text-white"
              >
                Quick View
              </Button>
            </div>
          </div>

          {/* Category Badge */}
          <Badge className="absolute top-3 left-3 backdrop-blur-sm bg-white/20 border border-white/30 text-gray-800">
            {artwork.category}
          </Badge>

          {/* Like Button */}
          <Button
            size="icon"
            variant="ghost"
            className={`absolute top-3 right-3 backdrop-blur-sm border border-white/30 hover:bg-white/30 ${
              artwork.isLiked
                ? "bg-red-500/20 text-red-500"
                : "bg-white/20 text-gray-600"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${artwork.isLiked ? "fill-current" : ""}`}
            />
          </Button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <div>
            <h3 className="text-lg text-gray-900 mb-1 line-clamp-1">
              {artwork.title}
            </h3>
            <p className="text-gray-600 text-sm">by {artwork.artist}</p>
          </div>

          {/* Rating */}
          {artwork.rating && artwork.reviewCount && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium text-gray-700">
                  {artwork.rating.toFixed(1)}
                </span>
              </div>
              <span className="text-sm text-gray-600">
                ({artwork.reviewCount} review
                {artwork.reviewCount !== 1 ? "s" : ""})
              </span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">{artwork.likes}</span>
            </div>
            <div className="backdrop-blur-sm bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-white/30 rounded-lg px-3 py-1">
              <span className="text-gray-900 font-medium">
                ${artwork.price.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 backdrop-blur-sm border border-white/20"
              size="sm"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/30"
            >
              View
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
