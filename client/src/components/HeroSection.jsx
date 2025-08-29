import { Button } from "./ui/button";
import { Palette, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import React, { useEffect, useRef } from "react";

/**
 * @param {{ onAuthClick?: () => void }} props
 */
export function HeroSection({ onAuthClick }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-gradient-to-r from-pink-400/30 to-purple-400/30 rounded-full blur-lg animate-pulse"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-10 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2">
                  <h1 className="text-3xl text-gray-900 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    ColorOstrich
                  </h1>
                  <Sparkles className="w-6 h-6 text-purple-500 animate-pulse" />
                </div>
              </div>

              <h2 className="text-5xl lg:text-6xl text-gray-900 mb-6 leading-tight">
                Discover
                <span className="block text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text animate-pulse">
                  Extraordinary
                </span>
                Artworks
              </h2>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Connect with talented artists worldwide and own unique pieces
                that speak to your soul. From digital masterpieces to
                traditional paintings, find your perfect art match.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-2xl px-8 py-4 shadow-lg shadow-purple-200/30 hover:shadow-xl hover:shadow-purple-200/40 transition-all duration-300"
                >
                  Start Exploring
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={onAuthClick}
                  className="backdrop-blur-sm bg-white/20 border-white/30 hover:bg-white/30 text-gray-700 rounded-2xl px-8 py-4 shadow-lg transition-all duration-300"
                >
                  Become an Artist
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="text-3xl text-gray-900 mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  10K+
                </div>
                <div className="text-gray-600">Artworks</div>
              </div>
              <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="text-3xl text-gray-900 mb-2 bg-gradient-to-r from-pink-600 to-blue-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  5K+
                </div>
                <div className="text-gray-600">Artists</div>
              </div>
              <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="text-3xl text-gray-900 mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  50K+
                </div>
                <div className="text-gray-600">Collectors</div>
              </div>
            </div>
          </div>

          {/* Right Content - Featured Artwork */}
          <div className="relative">
            <div className="backdrop-blur-sm bg-white/30 border border-white/40 rounded-3xl p-8 shadow-lg relative overflow-hidden group hover:scale-105 transition-all duration-500">
              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1717758220144-aae8c59dbd7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhaW50aW5nJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU1MjAzMDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Featured Artwork"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl text-gray-900">Abstract Symphony</h3>
                  <div className="backdrop-blur-sm bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/40 rounded-full px-4 py-2 shadow-lg">
                    <span className="text-gray-900 font-semibold">$2,500</span>
                  </div>
                </div>
                <p className="text-gray-700 text-lg">by Marina Rodriguez</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 flex items-center justify-center shadow-lg">
                    <span className="text-white text-sm font-bold">★</span>
                  </div>
                  <span className="text-gray-700">Verified Artist</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-6 -right-6 backdrop-blur-sm bg-gradient-to-r from-green-400/20 to-emerald-400/20 border border-white/40 rounded-full p-4 shadow-lg animate-bounce">
              <div className="w-4 h-4 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full animate-pulse"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 backdrop-blur-sm bg-gradient-to-r from-orange-400/20 to-red-400/20 border border-white/40 rounded-2xl p-3 shadow-lg">
              <span className="text-sm text-gray-700 font-semibold">
                🔥 Trending
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
