
import Header from "./components/Header/Header";

import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        
        <Header />
        <Hero />
        <About />
        <Skills />

        <main id="inicio">
          <h1>Meu novo portfólio</h1>
        </main>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
