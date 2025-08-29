import React from "react";

const sizeChart = [
  { size: "A5", cm: "15 x 21", inch: "6 x 8" },
  { size: "A4", cm: "21 x 30", inch: "8 x 12" },
  { size: "A3", cm: "30 x 42", inch: "12 x 17" },
  { size: "A2", cm: "42 x 60", inch: "17 x 23" },
  { size: "A1", cm: "60 x 84", inch: "23 x 33" },
  { size: "A0", cm: "84 x 118", inch: "33 x 45" },
];

const SizeChartModal = ({ setShowModal }) => (
  <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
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
          {sizeChart.map((row) => (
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
);

export default SizeChartModal;
