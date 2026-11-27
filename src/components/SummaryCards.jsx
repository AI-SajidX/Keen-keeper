"use client";

import {
  Users,
  AlertCircle,
  Clock,
  CheckCircle2,
} from "lucide-react";

export default function SummaryCards({ friends = [] }) {
  const totalFriends = friends.length;

  const overdueCount = friends.filter(
    (friend) => friend.status === "overdue"
  ).length;

  const dueSoonCount = friends.filter(
    (friend) => friend.status === "almost due"
  ).length;

  const onTrackCount = friends.filter(
    (friend) => friend.status === "on-track"
  ).length;

  const cards = [
    {
      title: "Total Friends",
      value: totalFriends,
      description: "Friends in your circle",
      icon: Users,
      color: "text-[#214F40]",
      iconBg: "bg-[#E8F1EC]",
    },
    {
      title: "Overdue",
      value: overdueCount,
      description: "Need to reconnect",
      icon: AlertCircle,
      color: "text-red-600",
      iconBg: "bg-red-50",
    },
    {
      title: "Due Soon",
      value: dueSoonCount,
      description: "Coming up soon",
      icon: Clock,
      color: "text-amber-600",
      iconBg: "bg-amber-50",
    },
    {
      title: "On Track",
      value: onTrackCount,
      description: "You're doing great",
      icon: CheckCircle2,
      color: "text-emerald-600",
      iconBg: "bg-emerald-50",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="card bg-white border border-gray-100 shadow-sm rounded-xl"
            >
              <div className="card-body p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500 font-medium">
                    {card.title}
                  </p>

                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${card.iconBg}`}
                  >
                    <Icon size={18} className={card.color} />
                  </div>
                </div>

                <h2 className={`text-3xl font-bold ${card.color}`}>
                  {card.value}
                </h2>

                <p className="text-xs text-gray-400">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}