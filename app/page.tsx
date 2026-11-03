import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gurus from "@/components/Gurus";
import Courses from "@/components/Courses";
import Kampni from "@/components/Kampni";
import ArtReach from "@/components/ArtReach";
import ReachUs from "@/components/ReachUs";
import Footer from "@/components/Footer";
import FooterHeight from "@/components/FooterHeight";
import Motion from "@/components/Motion";
import Tilt from "@/components/Tilt";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Gurus />
        <Courses />
        <Kampni />
        <ArtReach />
        <ReachUs />
      </main>
      <Footer />
      <FooterHeight />
      <Motion />
      <Tilt />
    </>
  );
}
