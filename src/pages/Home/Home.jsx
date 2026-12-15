import { useEffect } from "react";
import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Skills from "../../components/Skills/Skills";
import Projects from "../../components/Projects/Projects";
import Formation from "../../components/Formation/Formation";
import Contact from "../../components/Contact/Contact";

function Home() {
  useEffect(() => {
    if (window.location.hash === "#projetos") {
      setTimeout(() => {
        document.getElementById("projetos")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <About />
      <Formation />
      <Skills />
      <Projects />
      <Contact />
      
    </>
  );
}

export default Home;
