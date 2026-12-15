
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import ProjectDetails from "./pages/ProjectDetails/ProjectDetails";

import Header from "./components/Header/Header";

import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter basename="/portifolio-fabio">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/projetos/sgp"
              element={
                <>
                  <Header />
                  <ProjectDetails />
                </>
              }
            />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
