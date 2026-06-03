import AboutSection from "@/components/AboutSection";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import IndustriesServed from "@/components/IndustriesServed";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import StatsSection from "@/components/StatsSection";
import VisionMission from "@/components/VisionMission";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
       <Navbar />
      <Hero />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <IndustriesServed />
      <VisionMission />
      <ContactCTA />
      <Footer />
    </>
  );
}