import { Palette, Camera, Brush, Shapes, Scissors, Zap } from "lucide-react";
import { Button } from "./ui/button";
import React from "react";

const categories = [
  { id: "all", name: "All Artworks", icon: Palette, count: 1247 },
  { id: "painting", name: "Paintings", icon: Brush, count: 456 },
  { id: "digital", name: "Digital Art", icon: Zap, count: 342 },
  { id: "photography", name: "Photography", icon: Camera, count: 289 },
  { id: "sculpture", name: "Sculptures", icon: Shapes, count: 127 },
  { id: "mixed", name: "Mixed Media", icon: Scissors, count: 93 },
];

/**
 * @param {{ selectedCategory: string, onCategoryChange: (category: string) => void }} props
 */
export function CategoriesFilter({ selectedCategory, onCategoryChange }) {
  return (
    <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl text-gray-900 mb-6 text-center">
        Explore Categories
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;

          return (
            <Button
              key={category.id}
              variant="ghost"
              onClick={() => onCategoryChange(category.id)}
              className={`
                relative p-6 h-auto flex-col space-y-3 backdrop-blur-sm border border-white/30 rounded-xl
                transition-all duration-300 hover:scale-105
                ${
                  isSelected
                    ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-300/50 text-purple-700"
                    : "bg-white/15 hover:bg-white/25 text-gray-700"
                }
              `}
            >
              <div
                className={`
                w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm
                ${
                  isSelected
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    : "bg-white/20 border border-white/30"
                }
              `}
              >
                <Icon className="w-6 h-6" />
              </div>

              <div className="text-center">
                <div className="text-sm mb-1">{category.name}</div>
                <div
                  className={`text-xs ${
                    isSelected ? "text-purple-600" : "text-gray-500"
                  }`}
                >
                  {category.count} items
                </div>
              </div>

              {isSelected && (
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 pointer-events-none"></div>
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
