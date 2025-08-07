import HeroSection from "../components/UI/HeroSection";
import { About } from "./about";

export const Home = () => {
  return (
    <section className="py-5 flex flex-col gap-5" aria-label="home-page">
      <HeroSection />
      <About />
    </section>
  );
};
