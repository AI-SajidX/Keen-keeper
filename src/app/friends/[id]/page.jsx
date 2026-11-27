import FriendInfo from "@/components/FriendInfo";
import FriendStats from "@/components/FriendStats";
import RelationshipGoal from "@/components/RelationshipGoal";
import QuickCheckIn from "@/components/QuickCheckIn";
import friendsData from "@/data/friends.json";
import { notFound } from "next/navigation";

export default async function FriendDetailsPage({ params }) {
  const { id } = await params;

  const friend = friendsData.find(
    (item) => item.id === Number(id)
  );

  if (!friend) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F6F8FA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left Column */}
          <div className="lg:col-span-1">
            <FriendInfo friend={friend} />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">

            {/* Friendship Stats */}
            <FriendStats friend={friend} />

            {/* Relationship Goal */}
            <RelationshipGoal friend={friend} />

            {/* Quick Check-In */}
            <QuickCheckIn friend={friend} />

          </div>

        </div>
      </div>
    </main>
  );
}