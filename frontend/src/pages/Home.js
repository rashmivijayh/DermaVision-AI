import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import Statistics from "../components/home/Statistics";
import DiseaseSection from "../components/home/DiseaseSection";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";
import CTA from "../components/home/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <Statistics />
      <DiseaseSection />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;