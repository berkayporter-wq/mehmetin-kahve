import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Services from "./components/Services";
import SocialProof from "./components/SocialProof";
import Process from "./components/Process";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <Services />
      <SocialProof />
      <Process />
      <FAQ />
      <Footer />
      <ChatWidget />
    </main>
  );
}
