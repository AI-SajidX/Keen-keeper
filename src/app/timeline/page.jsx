"use client";

import { useEffect, useState } from "react";
import { Clock3, Phone, MessageSquare, Video } from "lucide-react";
import TimelineItem from "@/components/TimelineItem";

export default function TimelinePage() {
  const [entries, setEntries] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedEntries = JSON.parse(
      localStorage.getItem("keenkeeper-timeline") || "[]"
    );

    setEntries(savedEntries);
    setLoading(false);
  }, []);

  const filters = [
    { label: "All", value: "All" },
    { label: "Call", value: "Call", icon: Phone },
    { label: "Text", value: "Text", icon: MessageSquare },
    { label: "Video", value: "Video", icon: Video },
  ];

  const filteredEntries =
    activeFilter === "All"
      ? entries
      : entries.filter((entry) => entry.type === activeFilter);

  return (
    <main className="min-h-screen bg-[#F6F8FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-[#214F40] mb-2">
            <Clock3 size={20} />
            <span className="text-sm font-medium">Friendship Activity</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Your Timeline
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            A history of the moments you spent connecting with your friends.
          </p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="card-body p-5">
              <p className="text-sm text-gray-500">Total Check-ins</p>
              <h2 className="text-3xl font-bold text-[#214F40]">
                {entries.length}
              </h2>
            </div>
          </div>

          <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="card-body p-5">
              <p className="text-sm text-gray-500">Calls</p>
              <h2 className="text-3xl font-bold text-blue-600">
                {entries.filter((entry) => entry.type === "Call").length}
              </h2>
            </div>
          </div>

          <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="card-body p-5">
              <p className="text-sm text-gray-500">Messages & Videos</p>
              <h2 className="text-3xl font-bold text-purple-600">
                {entries.filter(
                  (entry) => entry.type === "Text" || entry.type === "Video"
                ).length}
              </h2>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card bg-white border border-gray-100 shadow-sm rounded-xl mb-6">
          <div className="card-body p-4">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const active = activeFilter === filter.value;
                const Icon = filter.icon;

                return (
                  <button
                    key={filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                    className={`btn btn-sm rounded-lg ${
                      active
                        ? "bg-[#214F40] text-white border-[#214F40] hover:bg-[#193D31]"
                        : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    {Icon && <Icon size={14} />}
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
          <div className="card-body p-5 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-gray-900 text-lg">
                Activity History
              </h2>

              <span className="badge badge-outline border-gray-200 text-gray-500">
                {filteredEntries.length} Activities
              </span>
            </div>

            {loading ? (
              <div className="flex justify-center py-12">
                <span className="loading loading-spinner loading-md text-[#214F40]"></span>
              </div>
            ) : filteredEntries.length > 0 ? (
              <div>
                {filteredEntries.map((entry) => (
                  <TimelineItem key={entry.id} entry={entry} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#E8F1EC] flex items-center justify-center mx-auto mb-4">
                  <Clock3 size={28} className="text-[#214F40]" />
                </div>

                <h3 className="font-semibold text-gray-900 text-lg">
                  No activities found
                </h3>

                <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto">
                  {activeFilter === "All"
                    ? "You haven't recorded any check-ins yet. Visit a friend's profile and make your first check-in!"
                    : `No ${activeFilter.toLowerCase()} activities found. Try another filter or make a new check-in.`}
                </p>

                {activeFilter !== "All" && (
                  <button
                    onClick={() => setActiveFilter("All")}
                    className="btn btn-sm mt-4 bg-[#214F40] text-white hover:bg-[#193D31] border-none"
                  >
                    Show All Activities
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}