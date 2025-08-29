// Folder: components/RequestPage/RatingsSection.jsx
import React from "react";

const RatingsSection = () => {
  return (
    <div className="p-8 border-t mt-8">
      <h4 className="text-lg font-bold mb-4">Reviews & Ratings</h4>
      <div className="bg-white rounded-lg p-6 shadow-md">
        <div className="flex items-center mb-4">
          <img
            className="w-12 h-12 rounded-full mr-4"
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Reviewer"
          />
          <div>
            <p className="font-semibold">John Doe</p>
            <p className="text-sm text-gray-600">5 stars</p>
          </div>
        </div>
        <p className="text-gray-700">
          The portrait turned out amazing! The attention to detail and delivery
          was beyond expectations.
        </p>
      </div>
    </div>
  );
};

export default RatingsSection;
