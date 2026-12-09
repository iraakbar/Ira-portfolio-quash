import Footer from "@/components/footer";
import Disha from "@/components/disha";
import Hats from "@/components/hats";
import Hero from "@/components/hero";
import { MobileDisha, MobileHats, MobileHero, MobileOutOfOffice, MobileProof, MobileWork } from "@/components/mobile";
import Nav from "@/components/nav";
import OutOfOffice from "@/components/out-of-office";
import Proof from "@/components/proof";
import SelectedWork from "@/components/selected-work";

// Homepage built from Ira's Figma design (design/figma-draft.pdf, 1280px frame).
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Desktop (1024px and up) follows the 1280px frame; phones and tablets get the mobile frame. */}
        <div className="hidden lg:block">
          <Hero />
          <Proof />
          <SelectedWork />
          <Disha />
          <Hats />
          <OutOfOffice />
        </div>
        <MobileHero />
        <MobileProof />
        <MobileWork />
        <MobileDisha />
        <MobileHats />
        <MobileOutOfOffice />
      </main>
      <Footer />
    </>
  );
}
