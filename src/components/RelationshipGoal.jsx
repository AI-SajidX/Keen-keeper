"use client";

import { useState } from "react";
import { Target, Pencil, Check, X } from "lucide-react";
import { toast } from "sonner";

export default function RelationshipGoal({ friend }) {
  const [goal, setGoal] = useState(friend.goal);
  const [isEditing, setIsEditing] = useState(false);
  const [newGoal, setNewGoal] = useState(friend.goal);

  const handleSave = () => {
    if (!newGoal || Number(newGoal) <= 0) {
      toast.error("Please enter a valid goal.");
      return;
    }

    setGoal(Number(newGoal));
    setIsEditing(false);
    toast.success("Relationship goal updated!");
  };

  const handleCancel = () => {
    setNewGoal(goal);
    setIsEditing(false);
  };

  return (
    <div className="card bg-white border border-gray-100 shadow-sm rounded-xl">
      <div className="card-body p-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#E8F1EC] flex items-center justify-center">
              <Target size={18} className="text-[#214F40]" />
            </div>

            <h2 className="font-semibold text-gray-900">
              Relationship Goal
            </h2>
          </div>

          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-ghost btn-sm text-[#214F40]"
            >
              <Pencil size={14} />
              Edit
            </button>
          )}
        </div>

        {/* Goal Display */}
        {!isEditing ? (
          <div className="mt-4 bg-[#F6F8FA] rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-[#214F40]">
              Every {goal} Days
            </p>

            <p className="text-xs text-gray-500 mt-2">
              Your target contact frequency
            </p>
          </div>
        ) : (
          <div className="mt-4">
            <label className="label text-sm text-gray-600">
              Contact every how many days?
            </label>

            <input
              type="number"
              min="1"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              className="input input-bordered w-full"
              placeholder="Enter days"
            />

            <div className="flex gap-2 mt-3">
              <button
                onClick={handleSave}
                className="btn btn-sm bg-[#214F40] hover:bg-[#183D31] text-white border-none flex-1"
              >
                <Check size={15} />
                Save
              </button>

              <button
                onClick={handleCancel}
                className="btn btn-sm btn-outline flex-1"
              >
                <X size={15} />
                Cancel
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}