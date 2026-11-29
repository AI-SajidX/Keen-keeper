"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function StatsPage() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const savedEntries = JSON.parse(
      localStorage.getItem("keenkeeper-timeline") || "[]"
    );

    setEntries(savedEntries);
  }, []);

  const activityData = [
    {
      name: "Text",
      value: entries.filter((entry) => entry.type === "Text").length,
      color: "#9333EA",
    },
    {
      name: "Call",
      value: entries.filter((entry) => entry.type === "Call").length,
      color: "#214F40",
    },
    {
      name: "Video",
      value: entries.filter((entry) => entry.type === "Video").length,
      color: "#39A66B",
    },
  ];

  const hasActivity = activityData.some((item) => item.value > 0);

  return (
    <main className="min-h-screen bg-[#F6F8FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5">
          Friendship Analytics
        </h1>

        {/* Chart Card */}
        <div className="card bg-white border border-gray-100 shadow-sm rounded-lg">
          <div className="card-body p-5">
            <h2 className="text-sm font-medium text-[#214F40]">
              By Interaction Type
            </h2>

            {/* Donut Chart */}
            <div className="h-64 sm:h-72 w-full">
              {hasActivity ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={activityData.filter((item) => item.value > 0)}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={66}
                      paddingAngle={4}
                      stroke="none"
                    >
                      {activityData
                        .filter((item) => item.value > 0)
                        .map((item) => (
                          <Cell
                            key={item.name}
                            fill={item.color}
                          />
                        ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-sm text-gray-400">
                    No interaction data yet
                  </p>
                </div>
              )}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-4 text-[10px] text-gray-500 mt-1">
              {activityData.map((item) => (
                <div key={item.name} className="flex items-center gap-1">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}