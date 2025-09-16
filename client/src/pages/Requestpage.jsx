//this is my next 
import React, { useState } from "react";
import { useEffect } from "react";

const sizes = ["A5", "A4", "A3", "A2", "A1", "A0"];
const mediums = ["Sketch", "Water Color", "Acrylic", "Digital"];

const RequestPage = ({ artist = {} }) => {
  const [selectedSize, setSelectedSize] = useState("A4");
  const [selectedMedium, setSelectedMedium] = useState("Sketch");
  const [image, setImage] = useState(null);
  const [address, setAddress] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto"; // Cleanup in case component unmounts
    };
  }, [showModal]);

  const handleImageUpload = (e) => {
    setImage(e.target.files[0]);
  };

  const estimatedAmount = () => {
    const sizeFactor = sizes.indexOf(selectedSize) + 1;
    const mediumFactor = mediums.indexOf(selectedMedium) + 1;
    return 500 + sizeFactor * 100 + mediumFactor * 150;
  };

  return (
    <div className="mt-10 ">
      <div>
        <div className="flex pb-10 h-full border-b-1 border-neutral-200">
          {/* Left Side - Artist Profile */}
          <div className="w-1/3 pt-20 mb-6 sticky top-0  h-full bg-white shadow-lg p-6 flex flex-col items-center">
            {/* Artist Circular Image */}
            <div className="relative w-32 h-32 mb-4">
              <img
                src={artist.image || "https://via.placeholder.com/150"}
                //   alt={artist.name || "Artist"}
                className="bg-red-500 w-32 h-32 rounded-full object-cover"
              />
            </div>

            {/* Artist Name and Small Circular Image */}
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-semibold text-center">
                {artist.name || "Artist"}
              </h3>
            </div>

            {/* Artist Stats */}
            <div className="text-sm text-center mt-2 mb-4 space-y-1">
              <p>Rating: {artist.rating || 4.5} ★</p>
            </div>

            {/* Form */}
            <div className="w-full">
              <label className="block text-sm font-medium mb-1">
                Select Size
              </label>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`px-2 py-1 border rounded ${
                      selectedSize === size
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-800 border-gray-300"
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="border-1 border-black-100 text-blue-500 px-2 rounded-md mb-1"
              >
                Size chart
              </button>

              <label className="block text-sm font-medium mb-1">Medium</label>
              <select
                className="w-full border rounded px-3 py-2 mb-4"
                value={selectedMedium}
                onChange={(e) => setSelectedMedium(e.target.value)}
              >
                {mediums.map((medium) => (
                  <option key={medium} value={medium}>
                    {medium}
                  </option>
                ))}
              </select>

              <label className="block text-sm font-medium mb-1">
                Upload Image
              </label>
              <label className="block w-full h-32 border-2 border-dashed border-gray-400 flex items-center justify-center text-gray-500 cursor-pointer mb-4 rounded">
                <span>{image ? image.name : "Click to upload image"}</span>
                <input
                  type="file"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>

              <label className="block text-sm font-medium mb-1">
                Delivery Address
              </label>
              <textarea
                className="w-full border rounded px-3 py-2 mb-4"
                rows="3"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              ></textarea>

              <div className="text-md font-semibold mb-4">
                Estimated Amount: ₹{estimatedAmount()}
              </div>
              <button className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition">
                Send Request
              </button>
            </div>
          </div>

          {/* Right Side - Past Projects */}
          <div className="w-2/3 p-6 overflow-y-auto h-full">
            <h2 className="text-2xl font-bold mb-4">Past Projects</h2>
            <div className="grid grid-cols-2 gap-4">
              {[...Array(10)].map((_, index) => (
                <div
                  key={index}
                  className="w-full h-60 rounded-xl overflow-hidden shadow-md bg-gray-100"
                >
                  <img
                    src={`https://source.unsplash.com/400x300/?portrait,${index}`}
                    alt="Past Project"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* rarings section */}
        <div className="bg-white mt-5 p-6 shadow-lg rounded-lg">
          {/* Header */}
          <h2 className="text-2xl font-bold mb-6">Ratings & Reviews</h2>

          {/* Overall Rating Summary */}
          <div className="flex flex-col md:flex-row md:justify-between mb-6 gap-6">
            {/* Average Rating */}
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold">4.3 ★</div>
              <div className="text-sm text-gray-600">
                <p>1,91,865 Ratings</p>
                <p>& 10,005 Reviews</p>
              </div>
            </div>

            {/* Rating Breakdown */}
            <div className="flex flex-col gap-1 text-sm w-full md:w-1/2">
              {[5, 4, 3, 2, 1].map((star, idx) => {
                const counts = [120247, 42858, 12689, 5115, 10956];
                return (
                  <div key={star} className="flex items-center gap-2">
                    <span className="w-4">{star}★</span>
                    <div className="w-full bg-gray-200 h-2 rounded">
                      <div
                        className="h-2 bg-green-500 rounded"
                        style={{ width: `${(counts[idx] / 191865) * 100}%` }}
                      ></div>
                    </div>
                    <span className="w-16 text-right">
                      {counts[idx].toLocaleString()}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Category Scores */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { label: "Camera", score: 3.8 },
                { label: "Battery", score: 4.0 },
                { label: "Display", score: 4.1 },
                { label: "Design", score: 4.2 },
              ].map(({ label, score }) => (
                <div key={label} className="flex flex-col items-center">
                  <div className="text-green-700 font-bold text-xl">
                    {score}
                  </div>
                  <div className="text-sm text-gray-600">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* User Uploaded Images */}
          <div className="flex items-center gap-3 overflow-x-auto mb-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="w-20 h-20 border border-gray-300 rounded-lg overflow-hidden flex-shrink-0 shadow-sm"
              >
                <img
                  src={`https://source.unsplash.com/80x80/?portrait,${i}`}
                  alt={`user-img-${i}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            <div className="w-20 h-20 flex items-center justify-center border border-gray-300 rounded-lg text-sm text-gray-600 flex-shrink-0 shadow-sm">
              +1416
            </div>
          </div>

          {/* Reviews */}
          <div className="space-y-6">
            {/* Review 1 */}
            <div className="border-b pb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-green-600 font-semibold">5★</span>
                <p className="font-semibold">Best in the market!</p>
              </div>
              <p className="text-sm text-gray-700 mb-2">
                This Phone Is Verry Best And Camera Is Good
              </p>
              <div className="flex gap-2 mb-2">
                <img
                  src="https://source.unsplash.com/50x50/?face"
                  alt="user1"
                  className="w-10 h-10 rounded object-cover"
                />
                <img
                  src="https://source.unsplash.com/51x51/?selfie"
                  alt="user2"
                  className="w-10 h-10 rounded object-cover"
                />
              </div>
              <p className="text-xs text-gray-500">
                <strong>Srinath Yadav</strong> • Certified Buyer, Deoghar
                District • 2 months ago
              </p>
            </div>

            {/* Review 2 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-green-600 font-semibold">4★</span>
                <p className="font-semibold">Pretty good</p>
              </div>
              <p className="text-sm text-gray-700">
                Outstanding phone in this price segment. Design is good with a
                vegan leather finish instead of glass back. Buttery smooth and
                lag free. Available RAM is around 3.2GB out of 7.34GB which is
                good for a regular user like me...
              </p>
              <p className="text-xs text-gray-500 mt-1">
                <strong>Anonymous</strong> • 3 months ago
              </p>
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="relative w-[400px] h-[500px] bg-white border border-gray-400 p-4 overflow-auto rounded-md">
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-black"
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>
            <table className="table-auto w-full border border-collapse border-gray-400 mt-6">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border border-gray-400 px-2 py-1">Size</th>
                  <th className="border border-gray-400 px-2 py-1">in cm</th>
                  <th className="border border-gray-400 px-2 py-1">in inch</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { size: "A5", cm: "15 x 21", inch: "6 x 8" },
                  { size: "A4", cm: "21 x 30", inch: "8 x 12" },
                  { size: "A3", cm: "30 x 42", inch: "12 x 17" },
                  { size: "A2", cm: "42 x 60", inch: "17 x 23" },
                  { size: "A1", cm: "60 x 84", inch: "23 x 33" },
                  { size: "A0", cm: "84 x 118", inch: "33 x 45" },
                ].map((row) => (
                  <tr key={row.size}>
                    <td className="border border-gray-300 px-2 py-1 text-center">
                      {row.size}
                    </td>
                    <td className="border border-gray-300 px-2 py-1 text-center">
                      {row.cm}
                    </td>
                    <td className="border border-gray-300 px-2 py-1 text-center">
                      {row.inch}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestPage;
