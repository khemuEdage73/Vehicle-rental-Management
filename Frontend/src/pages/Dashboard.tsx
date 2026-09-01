import BikeSearch from "../components/Dashboard/BikeSearch";
import DashboardCTA from "../components/Dashboard/DashboardCTA";
import HeroSection from "../components/Dashboard/HeroSection";
import PopularBikes from "../components/Dashboard/PopularBikes";
import WhyChooseUs from "../components/Dashboard/WhyChooseUs";


const Dashboard = () => {
  return (
    <main className="bg-slate-50">
        <HeroSection />
        <BikeSearch />
        <PopularBikes />
        <WhyChooseUs />
        <DashboardCTA />
    </main>
  );
};

export default Dashboard;
