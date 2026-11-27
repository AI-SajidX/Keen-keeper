import {
  CalendarDays,
  Clock,
  Target,
  Heart,
} from "lucide-react";

export default function FriendStats({ friend }) {
  const stats = [
    {
      title: "Days Since Contact",
      value: friend.days_since_contact,
      suffix: "days",
      description: "Since your last interaction",
      icon: Clock,
      color: "text-amber-600",
      iconBg: "bg-amber-50",
    },
    {
      title: "Relationship Goal",
      value: friend.goal,
      suffix: "days",
      description: "Your contact frequency goal",
      icon: Target,
      color: "text-[#214F40]",
      iconBg: "bg-[#E8F1EC]",
    },
    {
      title: "Next Contact",
      value: friend.next_due_date,
      suffix: "",
      description: "Suggested next check-in",
      icon: CalendarDays,
      color: "text-blue-600",
      iconBg: "bg-blue-50",
    },
    {
      title: "Friendship Status",
      value:
        friend.status === "overdue"
          ? "Overdue"
          : friend.status === "almost due"
          ? "Almost Due"
          : "On Track",
      suffix: "",
      description: "Based on your contact goal",
      icon: Heart,
      color:
        friend.status === "overdue"
          ? "text-red-600"
          : friend.status === "almost due"
          ? "text-amber-600"
          : "text-emerald-600",
      iconBg:
        friend.status === "overdue"
          ? "bg-red-50"
          : friend.status === "almost due"
          ? "bg-amber-50"
          : "bg-emerald-50",
    },
  ];

  return (
    <section>
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Friendship Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="card bg-white border border-gray-100 shadow-sm rounded-xl"
            >
              <div className="card-body p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      {stat.title}
                    </p>

                    <h3
                      className={`text-2xl font-bold mt-2 ${stat.color}`}
                    >
                      {stat.value}

                      {stat.suffix && (
                        <span className="text-sm font-medium ml-1">
                          {stat.suffix}
                        </span>
                      )}
                    </h3>
                  </div>

                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.iconBg}`}
                  >
                    <Icon size={18} className={stat.color} />
                  </div>
                </div>

                <p className="text-xs text-gray-400 mt-2">
                  {stat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}