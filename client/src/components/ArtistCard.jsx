import React from "react";
import { Trophy, Star, Users, Palette } from "lucide-react";
import { Link } from "react-router-dom"; // import Link

const ArtistCard = ({ artist }) => {
  const getRankBadgeColor = (rank) => {
    if (rank <= 3) return "bg-gradient-to-r from-yellow-400 to-orange-400";
    if (rank <= 10) return "bg-gradient-to-r from-purple-400 to-pink-400";
    return "bg-gradient-to-r from-gray-400 to-gray-500";
  };

  return (
    <div className="group relative">
      <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        {/* Rank Badge */}
        <div className="absolute top-4 left-4 z-10">
          <div
            className={`${getRankBadgeColor(
              artist.rank
            )} text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg`}
          >
            <div className="flex flex-col items-center text-xs">
              <Trophy className="w-3 h-3 mb-0.5" />
              <span className="font-bold">#{artist.rank}</span>
            </div>
          </div>
        </div>

        {/* Header Gradient */}
        <div className="h-24 bg-gradient-to-r from-purple-500/20 via-pink-500/15 to-blue-500/20 relative" />

        {/* Content */}
        <div className="relative px-6 pb-6 -mt-12">
          {/* Avatar */}
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-white p-1">
              <img
                src={artist.image}
                alt={artist.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* Artist Info */}
          <div className="text-center space-y-2 mb-6">
            <h3 className="text-xl text-gray-900">{artist.name}</h3>
            <p className="text-gray-600 text-sm">{artist.location}</p>
            <p className="text-gray-600 text-xs italic">
              @{artist.username} • {artist.category}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="text-center p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-yellow-500 mb-1">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-gray-900">{artist.rating}</span>
              </div>
              <div className="text-xs text-gray-600">Rating</div>
            </div>
            <div className="text-center p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-pink-500 mb-1">
                <Users className="w-4 h-4" />
                <span className="text-gray-900 text-sm">
                  {artist.followers.toLocaleString()}
                </span>
              </div>
              <div className="text-xs text-gray-600">Followers</div>
            </div>
            <div className="text-center p-3 backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-purple-500 mb-1">
                <Palette className="w-4 h-4" />
                <span className="text-gray-900 text-sm">
                  {artist.artworksCount}
                </span>
              </div>
              <div className="text-xs text-gray-600">Artworks</div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Link
              to="/about"
              className="flex-1 flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 
             hover:from-purple-700 hover:to-pink-700 text-white rounded-xl shadow-lg 
             shadow-purple-200/30 hover:shadow-xl hover:shadow-purple-200/40 
             transition-all duration-300 text-sm py-2"
            >
              View Profile
            </Link>
            <button className="backdrop-blur-sm bg-white/20 border border-white/30 hover:bg-white/30 text-gray-700 rounded-xl transition-all duration-300 px-4 text-sm">
              Follow
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ArtistCard;
