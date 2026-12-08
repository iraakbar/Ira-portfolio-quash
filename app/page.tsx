import Footer from "@/components/footer";
import Disha from "@/components/disha";
import Hats from "@/components/hats";
import Hero from "@/components/hero";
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
        <Hero />
        <Proof />
        <SelectedWork />
        <Disha />
        <Hats />
        <OutOfOffice />
      </main>
      <Footer />
    </>
  );
}
