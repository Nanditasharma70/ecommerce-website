import Header from "@/components/Header";
import HeaderTop from "@/components/HeaderTop";
import Hero from "@/components/Hero";
import DealCard from "@/components/DealCard";
import TodayDeal from "@/components/TodayDeal";


export default function Home() {
  return (
    <>
     <HeaderTop />
      <Header />
      <Hero/>
      <DealCard/>
      <TodayDeal/>
    </>
  );
}
