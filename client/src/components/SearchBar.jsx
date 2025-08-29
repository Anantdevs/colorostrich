import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <div className="mb-6 relative max-w-md">
      <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-2.5 text-gray-500" />
      <input
        type="text"
        placeholder="Search artists by name or username"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black"
      />
    </div>
  );
}
