"use client";

import { Phone, MessageSquare, Video } from "lucide-react";
import { toast } from "sonner";

export default function QuickCheckIn({ friend }) {
  const checkInOptions = [
    {
      type: "Call",
      icon: Phone,
      color: "bg-[#E8F1EC] text-[#214F40]",
    },
    {
      type: "Text",
      icon: MessageSquare,
      color: "bg-blue-50 text-blue-600",
    },
    {
      type: "Video",
      icon: Video,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const handleCheckIn = (type) => {
    const newEntry = {
      id: Date.now(),
      friendId: friend.id,
      friendName: friend.name,
      type: type,
      date: new Date().toISOString().split("T")[0],
    };

    // Get existing timeline data
    const existingEntries = JSON.parse(
      localStorage.getItem("keenkeeper-timeline") || "[]"
    );

    // Add new entry
    const updatedEntries = [newEntry, ...existingEntries];

    // Save to localStorage
    localStorage.setItem(
      "keenkeeper-timeline",
      JSON.stringify(updatedEntries)
    );

    toast.success(`${type} check-in recorded with ${friend.name}!`);
  };

  return (
    <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
      <div className="card-body p-5">

        {/* Header */}
        <h2 className="text-lg font-bold text-gray-900">
          Quick Check-In
        </h2>

        <p className="text-sm text-gray-500">
          Record your latest interaction with {friend.name}.
        </p>

        {/* Check-in Buttons */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          {checkInOptions.map((option) => {
            const Icon = option.icon;

            return (
              <button
                key={option.type}
                onClick={() => handleCheckIn(option.type)}
                className="flex flex-col items-center gap-2 border border-gray-100 rounded-xl p-4 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${option.color}`}
                >
                  <Icon size={20} />
                </div>

                <span className="text-sm font-medium text-gray-700">
                  {option.type}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}