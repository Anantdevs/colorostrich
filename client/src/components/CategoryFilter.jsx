import React from "react";
import { FunnelIcon } from "@heroicons/react/24/outline";

export default function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-8">
      <div className="flex items-center gap-2">
        <FunnelIcon className="h-6 w-6 text-gray-700" />
        <span className="font-medium text-gray-700">Filter by:</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1 rounded-full border text-sm font-semibold transition ${
              selectedCategory === cat
                ? "bg-black text-white"
                : "bg-white text-black border-gray-400 hover:bg-black hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
