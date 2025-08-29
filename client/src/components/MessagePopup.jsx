import React from "react";

const messages = [];

const chatList = [
  {
    name: "Kartik",
    role: "Sketch",
    date: "18/03/2025",
    status: "Hired",
    active: true,
  },
  {
    name: "Artist 2",
    role: "Acrylic",
    date: "14/04/2024",
    status: "In-touch",
    active: false,
  },
  {
    name: "Artist 3",
    role: "Sketch",
    date: "16/03/2024",
    status: "In-touch",
    active: false,
  },
  {
    name: "Artist 4",
    role: "Sketch",
    date: "15/03/2024",
    status: "",
    active: false,
  },
];

const MessagePopup = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-white/30 backdrop-blur-sm  bg-opacity flex justify-center items-center z-50">
      <div className="bg-white w-[95%] max-w-6xl h-[80vh] rounded-lg shadow-xl flex overflow-hidden">
        <div className="w-1/3 border-r border-gray-200 bg-gray-50 overflow-y-auto">
          <div className="px-4 py-3 font-semibold text-lg border-b">
            All Messages
          </div>
          {chatList.map((chat, index) => (
            <div
              key={index}
              className={`px-4 py-3 cursor-pointer hover:bg-gray-200 ${
                chat.active ? "bg-white font-semibold shadow-inner" : ""
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="text-sm">{chat.name}</div>
                  <div className="text-xs text-gray-500">{chat.role}</div>
                </div>
                <div className="text-xs text-gray-400">{chat.date}</div>
              </div>
              <div className="mt-1 text-xs">
                {chat.status && (
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-white text-[10px] ${
                      chat.status === "Hired" ? "bg-green-500" : "bg-blue-500"
                    }`}
                  >
                    {chat.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right Chat Panel */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-gray-100">
            <div>
              <h2 className="text-lg font-semibold">Kartik</h2>
              <p className="text-sm text-gray-500">Sketch</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-black text-xl"
            >
              ✕
            </button>
          </div>

          {/* Chat Body */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 bg-white">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[75%] ${
                  msg.sender === "you" ? "ml-auto text-right" : "text-left"
                }`}
              >
                <div
                  className={`inline-block px-4 py-2 rounded-lg text-sm ${
                    msg.sender === "you"
                      ? "bg-blue-100 text-blue-900"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  {msg.text}
                </div>
                <div className="text-xs text-gray-400 mt-1">{msg.time}</div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="px-6 py-3 border-t border-gray-200 flex gap-3 items-center">
            <input
              type="text"
              placeholder="Write a message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full outline-none"
            />
            <button className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagePopup;
