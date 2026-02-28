import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import AboutSection from "@/components/AboutSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import ReportFormModal from "@/components/ReportFormModal";

const Index = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);

  return (
    <>
      <Navbar onCtaClick={openModal} />
      <main>
        <HeroSection onCtaClick={openModal} />
        <ProblemSection />
        <AboutSection />
        <HowItWorksSection />
        <BenefitsSection onCtaClick={openModal} />
        <TestimonialsSection />
        <ServicesSection onCtaClick={openModal} />
      </main>
      <Footer />
      <ReportFormModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default Index;
