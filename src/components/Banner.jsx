"use client";

import { UserPlus } from "lucide-react";
import { toast } from "sonner";

export default function Banner() {
  const handleAddFriend = () => {
    toast.info("Add Friend feature will be available soon!");
  };

  return (
    <section className="bg-[#F6F8FA] px-4 py-12 sm:py-16">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#214F40]">
          Friends to keep close in your life
        </h1>

        {/* Subtitle */}
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-7 text-gray-500">
          Stay connected with the people who matter most.
          Keep track of your friendships and never let
          meaningful connections fade away.
        </p>

        {/* Add Friend Button */}
        <button
          onClick={handleAddFriend}
          className="btn btn-sm mt-6 bg-[#214F40] hover:bg-[#183D31] text-white border-none rounded-md px-4"
        >
          <UserPlus size={16} />
          Add a Friend
        </button>
      </div>
    </section>
  );
}