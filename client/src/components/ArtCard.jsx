import React from "react";

const ArtCard = ({ image, title, artist, price }) => {
  return (
    <div className="rounded-2xl overflow-hidden shadow-md bg-white transition-transform transform hover:scale-105 hover:shadow-xl duration-300">
      <img src={image} alt={title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-600">by {artist}</p>
        <p className="text-sm text-purple-600 font-medium mt-1">${price}</p>
      </div>
    </div>
  );
};

export default ArtCard;
