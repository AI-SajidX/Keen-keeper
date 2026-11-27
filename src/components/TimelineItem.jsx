import { Phone, MessageSquare, Video, CalendarDays } from "lucide-react";

export default function TimelineItem({ entry }) {
  const typeStyles = {
    Call: {
      icon: Phone,
      color: "bg-[#E8F1EC] text-[#214F40]",
    },
    Text: {
      icon: MessageSquare,
      color: "bg-blue-50 text-blue-600",
    },
    Video: {
      icon: Video,
      color: "bg-purple-50 text-purple-600",
    },
  };

  const style = typeStyles[entry.type] || typeStyles.Call;
  const Icon = style.icon;

  const formattedDate = new Date(
    `${entry.date}T00:00:00`
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="relative flex gap-4 pb-6">
      {/* Timeline Line */}
      <div className="absolute left-5 top-12 bottom-0 w-px bg-gray-200" />

      {/* Icon */}
      <div
        className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${style.color}`}
      >
        <Icon size={17} />
      </div>

      {/* Content */}
      <div className="card bg-white border border-gray-100 shadow-sm rounded-xl flex-1">
        <div className="card-body p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900">
                {entry.type} with {entry.friendName}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Friendship check-in recorded
              </p>
            </div>

            <span className="badge badge-outline border-gray-200 text-gray-500 gap-1">
              <CalendarDays size={12} />
              {formattedDate}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}