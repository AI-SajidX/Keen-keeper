"use client";

import Link from "next/link";
import { ArrowLeft, Bell, Archive, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function FriendInfo({ friend }) {
  const statusStyles = {
    overdue: "bg-red-500 text-white",
    "almost due": "bg-yellow-100 text-yellow-700",
    "on-track": "bg-green-100 text-green-700",
  };

  const statusLabels = {
    overdue: "Overdue",
    "almost due": "Almost Due",
    "on-track": "On Track",
  };

  const statusClass =
    statusStyles[friend.status] || statusStyles["on-track"];

  const handleSnooze = () => {
    toast.success(`Reminder snoozed for ${friend.name}`);
  };

  const handleArchive = () => {
    toast.info("Archive feature will be available soon.");
  };

  const handleDelete = () => {
    toast.info("Delete feature will be available soon.");
  };

  return (
    <div>
      {/* Profile Card */}
      <div className="card bg-white border border-gray-100 shadow-sm rounded-lg">
        <div className="card-body items-center text-center p-5">
          {/* Back Button */}
          <div className="w-full text-left">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-[#214F40]"
            >
              <ArrowLeft size={13} />
              Back
            </Link>
          </div>

          {/* Profile Picture */}
          <div className="avatar mt-1">
            <div className="w-12 h-12 rounded-full">
              <img src={friend.picture} alt={friend.name} />
            </div>
          </div>

          {/* Name */}
          <h2 className="text-sm font-semibold text-gray-900">
            {friend.name}
          </h2>

          {/* Status */}
          <span className={`badge badge-xs ${statusClass}`}>
            {statusLabels[friend.status] || "On Track"}
          </span>

          {/* Tag */}
          {friend.tags?.length > 0 && (
            <span className="badge badge-xs bg-green-100 text-green-700 border-none">
              {friend.tags[0]}
            </span>
          )}

          {/* Bio */}
          <p className="text-xs text-gray-500 italic mt-1">
            "{friend.bio}"
          </p>

          {/* Preferred Contact */}
          <p className="text-[10px] text-gray-400">
            Preferred: email
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-1.5 mt-2">
        <button
          onClick={handleSnooze}
          className="btn btn-sm bg-white border border-gray-100 rounded-sm text-xs font-normal hover:bg-gray-50"
        >
          <Bell size={12} />
          Snooze 2 Weeks
        </button>

        <button
          onClick={handleArchive}
          className="btn btn-sm bg-white border border-gray-100 rounded-sm text-xs font-normal hover:bg-gray-50"
        >
          <Archive size={12} />
          Archive
        </button>

        <button
          onClick={handleDelete}
          className="btn btn-sm bg-white border border-gray-100 rounded-sm text-xs font-normal text-red-500 hover:bg-red-50"
        >
          <Trash2 size={12} />
          Delete
        </button>
      </div>
    </div>
  );
}