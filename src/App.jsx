
import Header from "./components/Header/Header";

import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Header />

        <main id="inicio">
          <h1>Meu novo portfólio</h1>
        </main>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
