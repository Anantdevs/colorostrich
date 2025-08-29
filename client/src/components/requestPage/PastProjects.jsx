// Folder: components/RequestPage/PastProjects.jsx
import React from "react";

const dummyImages = [
  "https://source.unsplash.com/random/300x300?art",
  "https://source.unsplash.com/random/301x300?sketch",
  "https://source.unsplash.com/random/302x300?painting",
  "https://source.unsplash.com/random/303x300?portrait",
];

const PastProjects = () => {
  return (
    <div className="w-1/2 p-8">
      <h3 className="text-xl font-semibold mb-4">Past Projects</h3>
      <div className="grid grid-cols-2 gap-4">
        {dummyImages.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`art-${index}`}
            className="rounded-lg shadow-md border"
          />
        ))}
      </div>
    </div>
  );
};

export default PastProjects;
