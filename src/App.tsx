import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Work from "./components/Work";
import Projects from "./components/Projects";
import Community from "./components/Community";
import Contact from "./components/Contact";

export default function App() {
  return (
    <main style={{ overflowX: "clip" }}>
      <Hero />
      <Marquee />
      <About />
      <Work />
      <Projects />
      <Community />
      <Contact />
    </main>
  );
}
