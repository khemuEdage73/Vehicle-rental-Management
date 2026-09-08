import BikeSearch from "../components/Dashboard/BikeSearch";
import DashboardCTA from "../components/Dashboard/DashboardCTA";
import HeroSection from "../components/Dashboard/HeroSection";
import PopularBikes from "../components/Dashboard/PopularBikes";
import WhyChooseUs from "../components/Dashboard/WhyChooseUs";
import { useEffect, useState } from "react";
import { getDashboardStats } from "../api/dashboard.api";
import type { DashboardStats } from "../api/dashboard.api";

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      }
    };

    void fetchStats();
  }, []);
  return (
    <main className="bg-slate-50">
      <HeroSection stats={stats} />
      <BikeSearch />
      <PopularBikes />
      <WhyChooseUs />
      <DashboardCTA stats={stats} />
    </main>
  );
};

export default Dashboard;
