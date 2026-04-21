import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Research from "./components/Research";
import Interests from "./components/Interests";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="border-t border-slate-200" />
        <About />
        <div className="border-t border-slate-200" />
        <Research />
        <div className="border-t border-slate-200" />
        <Interests />
        <div className="border-t border-slate-200" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
