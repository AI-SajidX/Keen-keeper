import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  CalendarDays,
  Clock,
  Archive,
  Trash2,
  Heart,
} from "lucide-react";

export default function FriendInfo({ friend }) {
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
    <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
      <div className="card-body p-5 sm:p-6">

        {/* Back Button */}
        <Link
          href="/"
          className="btn btn-ghost btn-sm w-fit text-gray-500 -ml-2 mb-2"
        >
          <ArrowLeft size={16} />
          Back to Friends
        </Link>

        {/* Profile */}
        <div className="flex flex-col items-center text-center mt-2">
          <div className="avatar">
            <div className="w-24 h-24 rounded-full ring-4 ring-[#E8F1EC] ring-offset-2">
              <img
                src={friend.picture}
                alt={friend.name}
              />
            </div>
          </div>

          <h1 className="text-xl font-bold text-gray-900 mt-4">
            {friend.name}
          </h1>

          <span className={`badge ${status.badge} badge-sm mt-2`}>
            {status.label}
          </span>

          <div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
            <Mail size={15} />
            <span>{friend.email}</span>
          </div>
        </div>

        {/* Bio */}
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            About
          </h3>

          <p className="text-sm leading-6 text-gray-500">
            {friend.bio}
          </p>
        </div>

        {/* Tags */}
        <div className="mt-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">
            Tags
          </h3>

          <div className="flex flex-wrap gap-2">
            {friend.tags.map((tag, index) => (
              <span
                key={index}
                className="badge badge-outline badge-sm text-gray-500 border-gray-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-2 gap-3 mt-5">
          <div className="bg-[#F6F8FA] rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <Clock size={13} />
              Last Contact
            </div>

            <p className="font-semibold text-gray-800 mt-1">
              {friend.days_since_contact} days ago
            </p>
          </div>

          <div className="bg-[#F6F8FA] rounded-lg p-3">
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <CalendarDays size={13} />
              Contact Goal
            </div>

            <p className="font-semibold text-gray-800 mt-1">
              Every {friend.goal} days
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 border-t border-gray-100 pt-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">
            Actions
          </h3>

          <div className="flex flex-col gap-2">
            <button className="btn btn-sm bg-[#E8F1EC] hover:bg-[#D6E7DD] text-[#214F40] border-none">
              <Heart size={15} />
              Snooze 2 Weeks
            </button>

            <button className="btn btn-sm btn-outline border-gray-200 text-gray-600">
              <Archive size={15} />
              Archive Friend
            </button>

            <button className="btn btn-sm btn-outline border-red-200 text-red-500 hover:bg-red-50 hover:border-red-200">
              <Trash2 size={15} />
              Delete Friend
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}