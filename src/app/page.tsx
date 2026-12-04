import Header from "./component/header";
import HeroSection from "./component/Hero";
import Experience from "./component/Experience";
import Projects from "./component/Projects";
import SplashScreen from "./component/SplashScreen";

import Skills from "./component/skills";
import Footer from "./component/Footer";

export default function Home() {
  return (
    <div className="premium-shell">
      <SplashScreen />
      <Header />
      <HeroSection />
      <Experience />
      <Projects />
      <Skills />
      <Footer />
    </div>
  );
}
