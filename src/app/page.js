import Banner from "@/components/Banner";
import SummaryCards from "@/components/SummaryCards";
import FriendGrid from "@/components/FriendGrid";
import friendsData from "@/data/friends.json";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F8FA]">
      {/* Hero Banner */}
      <Banner />

      {/* Summary Cards */}
      <SummaryCards friends={friendsData} />

      {/* Friends Grid */}
      <FriendGrid friends={friendsData} />
    </main>
  );
}