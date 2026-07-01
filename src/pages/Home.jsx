import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Courses from "../components/Courses";
import WhyChooseUs from "../components/WhyChooseUs";
import Placements from "../components/Placements";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import TrustedCompanies from "../components/TrustedCompanies";

function Home() {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <Stats />
      <Courses />
      <WhyChooseUs />
      <Placements />
      <Gallery />
      <Testimonials />
    </>
  );
}

export default Home;