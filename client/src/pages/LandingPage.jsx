import CtaSection from "../components/CtaSection.jsx";
import DashboardPreviewSection from "../components/DashboardPreviewSection.jsx";
import FeaturesSection from "../components/FeaturesSection.jsx";
import Footer from "../components/Footer.jsx";
import HeroSection from "../components/HeroSection.jsx";
import HowItWorksSection from "../components/HowItWorksSection.jsx";
import Navbar from "../components/Navbar.jsx";

/**
 * Public landing page composing all seven PrepPilot sections.
 */
export default function LandingPage({
  status,
  healthData,
  errorMessage,
  onRetryHealth,
}) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <DashboardPreviewSection />
        <CtaSection />
      </main>
      <Footer
        status={status}
        healthData={healthData}
        errorMessage={errorMessage}
        onRetryHealth={onRetryHealth}
      />
    </div>
  );
}

