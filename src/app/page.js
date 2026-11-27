import Banner from "@/components/Banner";
import SummaryCards from "@/components/SummaryCards";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F8FA]">
      {/* Home Banner */}
      <Banner />

      {/* Summary Cards */}
      <SummaryCards friends={[]} />

      {/* Friends Section will be added next */}
    </main>
  );
}