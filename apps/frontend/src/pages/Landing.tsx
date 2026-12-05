import React from "react";
import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import LiveCollabDemo from "../components/landing/LiveCollabDemo";
import BentoFeatures from "../components/landing/BentoFeatures";
import HowItWorks from "../components/landing/HowItWorks";
import UseCasesSection from "../components/landing/UseCasesSection";
import FaqAndCta from "../components/landing/FaqAndCta";

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-surface-950 text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <LiveCollabDemo />
        <BentoFeatures />
        <HowItWorks />
        <UseCasesSection />
        <FaqAndCta />
      </main>
    </div>
  );
};

export default Landing;
