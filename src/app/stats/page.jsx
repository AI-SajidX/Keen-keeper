"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartPie, Users, Activity, Phone, MessageSquare, Video } from "lucide-react";
import friendsData from "@/data/friends.json";

const COLORS = ["#214F40", "#6CA58B", "#E5B45C", "#A8C5B5"];

export default function StatsPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedEntries = JSON.parse(
      localStorage.getItem("keenkeeper-timeline") || "[]"
    );

    setEntries(savedEntries);
    setLoading(false);
  }, []);

  const callCount = entries.filter((entry) => entry.type === "Call").length;
  const textCount = entries.filter((entry) => entry.type === "Text").length;
  const videoCount = entries.filter((entry) => entry.type === "Video").length;

  const activityData = [
    { name: "Call", value: callCount },
    { name: "Text", value: textCount },
    { name: "Video", value: videoCount },
  ].filter((item) => item.value > 0);

  const statusData = [
    {
      name: "Overdue",
      value: friendsData.filter((friend) => friend.status === "overdue").length,
    },
    {
      name: "Almost Due",
      value: friendsData.filter((friend) => friend.status === "almost due").length,
    },
    {
      name: "On Track",
      value: friendsData.filter((friend) => friend.status === "on-track").length,
    },
  ];

  const summaryCards = [
    {
      title: "Total Friends",
      value: friendsData.length,
      icon: Users,
      color: "text-[#214F40]",
      bg: "bg-[#E8F1EC]",
    },
    {
      title: "Total Check-ins",
      value: entries.length,
      icon: Activity,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Total Calls",
      value: callCount,
      icon: Phone,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Texts & Videos",
      value: textCount + videoCount,
      icon: MessageSquare,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F6F8FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-[#214F40] mb-2">
            <ChartPie size={20} />
            <span className="text-sm font-medium">Friendship Insights</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Your Statistics
          </h1>

          <p className="text-gray-500 mt-2">
            Track your friendships and see how you stay connected.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="card bg-white border border-gray-100 shadow-sm rounded-xl"
              >
                <div className="card-body p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{card.title}</p>
                      <h2 className="text-3xl font-bold text-gray-900 mt-2">
                        {loading ? "..." : card.value}
                      </h2>
                    </div>

                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.bg}`}
                    >
                      <Icon size={20} className={card.color} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Activity Chart */}
          <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="card-body p-5 sm:p-6">
              <h2 className="text-lg font-bold text-gray-900">
                Check-in Activity
              </h2>

              <p className="text-sm text-gray-500">
                Breakdown of your calls, texts and videos.
              </p>

              <div className="h-72 mt-4">
                {loading ? (
                  <div className="h-full flex justify-center items-center">
                    <span className="loading loading-spinner text-[#214F40]"></span>
                  </div>
                ) : activityData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={activityData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label
                      >
                        {activityData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={COLORS[index]}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <Activity size={36} className="text-gray-300 mb-3" />
                    <p className="font-medium text-gray-700">
                      No activity yet
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      Make your first friendship check-in.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Relationship Status Chart */}
          <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
            <div className="card-body p-5 sm:p-6">
              <h2 className="text-lg font-bold text-gray-900">
                Relationship Status
              </h2>

              <p className="text-sm text-gray-500">
                How frequently you're connecting with your friends.
              </p>

              <div className="h-72 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label
                    >
                      {statusData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Breakdown */}
        <div className="card bg-white border border-gray-100 shadow-sm rounded-xl mt-6">
          <div className="card-body p-5 sm:p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Activity Breakdown
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[#E8F1EC]">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                  <Phone size={18} className="text-[#214F40]" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Calls</p>
                  <p className="text-xl font-bold text-[#214F40]">
                    {loading ? "..." : callCount}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                  <MessageSquare size={18} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Texts</p>
                  <p className="text-xl font-bold text-blue-600">
                    {loading ? "..." : textCount}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl bg-purple-50">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                  <Video size={18} className="text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Videos</p>
                  <p className="text-xl font-bold text-purple-600">
                    {loading ? "..." : videoCount}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}