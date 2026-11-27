import FriendCard from "./FriendCard";

export default function FriendGrid({ friends = [] }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">

      {/* Section Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Your Friends
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Keep your connections strong and meaningful.
          </p>
        </div>

        <span className="badge badge-outline border-gray-200 text-gray-500">
          {friends.length} Friends
        </span>
      </div>

      {/* Friends Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {friends.map((friend) => (
          <FriendCard
            key={friend.id}
            friend={friend}
          />
        ))}
      </div>

    </section>
  );
}