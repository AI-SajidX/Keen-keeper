import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

export default function FriendCard({ friend }) {
  const statusStyles = {
    overdue: {
      label: "Overdue",
      badge: "badge-error",
    },
    "almost due": {
      label: "Almost Due",
      badge: "badge-warning",
    },
    "on-track": {
      label: "On Track",
      badge: "badge-success",
    },
  };

  const status = statusStyles[friend.status] || statusStyles["on-track"];

  return (
    <Link
      href={`/friends/${friend.id}`}
      className="card bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 rounded-xl overflow-hidden"
    >
      <div className="card-body p-5">
        {/* Profile Section */}
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-14 h-14 rounded-full ring-2 ring-[#E8F1EC] ring-offset-2">
              <img
                src={friend.picture}
                alt={friend.name}
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-gray-900 truncate">
              {friend.name}
            </h2>

            <div className="mt-1">
              <span className={`badge badge-sm ${status.badge}`}>
                {status.label}
              </span>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
          <CalendarDays size={15} className="text-[#214F40]" />

          <span>
            Last contacted{" "}
            <span className="font-medium text-gray-700">
              {friend.days_since_contact} days ago
            </span>
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {friend.tags.map((tag, index) => (
            <span
              key={index}
              className="badge badge-outline badge-sm text-gray-500 border-gray-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* View Details */}
        <div className="flex items-center justify-between mt-5 pt-3 border-t border-gray-100">
          <span className="text-xs font-medium text-[#214F40]">
            View Details
          </span>

          <ArrowUpRight
            size={16}
            className="text-[#214F40]"
          />
        </div>
      </div>
    </Link>
  );
}