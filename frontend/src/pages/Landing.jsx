import LandingNavbar from '../components/landing/LandingNavbar';
import Hero from '../components/landing/Hero';
import PlatformIntegration from '../components/landing/PlatformIntegration';
import ProblemSection from '../components/landing/ProblemSection';
import SolutionSection from '../components/landing/SolutionSection';
import Features from '../components/landing/Features';
import HowItWorks from '../components/landing/HowItWorks';
import StatsSection from '../components/landing/StatsSection';
import Differentiation from '../components/landing/Differentiation';
import Testimonials from '../components/landing/Testimonials';
import PricingSection from '../components/landing/PricingSection';
import DemoSection from '../components/landing/DemoSection';
import FAQSection from '../components/landing/FAQSection';
import FinalCTA from '../components/landing/FinalCTA';
import LandingFooter from '../components/landing/LandingFooter';
import SmoothScroll from '../components/ui/SmoothScroll';

const Landing = () => {
  return (
    <div className="bg-background text-text-primary selection:bg-primary/30">
        <LandingNavbar />
        <SmoothScroll>
            <main>
                <Hero />
                <PlatformIntegration />
                <ProblemSection />
                <SolutionSection />
                <Features />
                <HowItWorks />
                <StatsSection />
                <Differentiation />
                <Testimonials />
                <PricingSection />
                <DemoSection />
                <FAQSection />
                <FinalCTA />
                <LandingFooter />
            </main>
        </SmoothScroll>
    </div>
  );
};

export default Landing;
