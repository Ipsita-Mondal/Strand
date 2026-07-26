import Nav from "@/components/Nav";
import HeroScene from "@/components/Hero/HeroScene";
import SignalCollection from "@/components/Story/SignalCollection";
import IntroducingStrand from "@/components/Story/IntroducingStrand";
import AIVisibilityControl from "@/components/Story/AIVisibilityControl";
import AIScene from "@/components/Story/AIScene";
import OurProjects from "@/components/Story/OurProjects";
import HowItWorks from "@/components/Story/HowItWorks";
import Pricing from "@/components/Story/Pricing";
import FAQ from "@/components/Story/FAQ";
import FinalCTA from "@/components/Closing/FinalCTA";
import ScrollStrandProvider from "@/animations/useScrollStrand";

export default function Home() {
  return (
    <ScrollStrandProvider>
      <div className="bg-paper text-ink">
        <Nav />
        <main>
          <HeroScene />
          <SignalCollection />
          <IntroducingStrand />
          <AIVisibilityControl />
          <AIScene />
          <OurProjects />
          <HowItWorks />
          <Pricing />
          <FAQ />
          <FinalCTA />
        </main>
      </div>
    </ScrollStrandProvider>
  );
}
