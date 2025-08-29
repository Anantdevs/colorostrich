// Folder: components/RequestPage/ArtistSidebar.jsx
import React from "react";

const sizes = ["A5", "A4", "A3", "A2", "A1", "A0"];
const mediums = ["Sketch", "Water Color", "Acrylic", "Digital"];

const ArtistSidebar = ({
  artist,
  selectedSize,
  setSelectedSize,
  selectedMedium,
  setSelectedMedium,
  image,
  handleImageUpload,
  address,
  setAddress,
  estimatedAmount,
  setShowModal,
}) => {
  return (
    <div className="w-1/2 px-8">
      <h2 className="text-xl font-bold mb-4">Commission {artist.name}</h2>

      <label className="block mb-2">Select Size:</label>
      <select
        className="mb-4 w-full p-2 border"
        value={selectedSize}
        onChange={(e) => setSelectedSize(e.target.value)}
      >
        {sizes.map((size) => (
          <option key={size}>{size}</option>
        ))}
      </select>

      <button
        className="text-sm text-blue-600 underline mb-4"
        onClick={() => setShowModal(true)}
      >
        View size chart
      </button>

      <label className="block mb-2">Select Medium:</label>
      <select
        className="mb-4 w-full p-2 border"
        value={selectedMedium}
        onChange={(e) => setSelectedMedium(e.target.value)}
      >
        {mediums.map((medium) => (
          <option key={medium}>{medium}</option>
        ))}
      </select>

      <label className="block mb-2">Upload Reference Image:</label>
      <input type="file" onChange={handleImageUpload} className="mb-4" />

      <label className="block mb-2">Shipping Address:</label>
      <textarea
        className="w-full p-2 border mb-4"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <div className="font-semibold text-lg">
        Estimated Amount: ₹{estimatedAmount()}
      </div>
    </div>
  );
};

export default ArtistSidebar;
