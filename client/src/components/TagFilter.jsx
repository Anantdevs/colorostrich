import React from 'react';

const TagFilter = () => {
    const tags = ["For You", "Following", "Best of Kalakriti"];
    return (
      <div className="flex space-x-3 mb-4 overflow-x-auto">
        {tags.map(tag => (
          <button
            key={tag}
            className="px-4 py-2 border rounded-full bg-white hover:bg-gray-100 text-sm font-medium"
          >
            {tag}
          </button>
        ))}
      </div>
    );
  };
  
  export default TagFilter;
  