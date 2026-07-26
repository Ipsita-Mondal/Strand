import Nav from "@/components/Nav";
import HeroScene from "@/components/Hero/HeroScene";
import IntroducingStrand from "@/components/Story/IntroducingStrand";
import SignalCollection from "@/components/Story/SignalCollection";
import AIScene from "@/components/Story/AIScene";
import VisibilityScene from "@/components/Story/VisibilityScene";
import DashboardReveal from "@/components/Product/DashboardReveal";
import FinalCTA from "@/components/Closing/FinalCTA";
import ScrollStrandProvider from "@/animations/useScrollStrand";

export default function Home() {
  return (
    <ScrollStrandProvider>
      <div className="bg-paper text-ink">
        <Nav />
        <main>
          <HeroScene />
          <IntroducingStrand />
          <SignalCollection />
          <AIScene />
          <VisibilityScene />
          <DashboardReveal />
          <FinalCTA />
        </main>
      </div>
    </ScrollStrandProvider>
  );
}
