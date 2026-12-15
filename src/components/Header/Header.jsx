
import { useState } from "react";
import {
  FiMenu,
  FiX,
  FiArrowUpRight,
  FiSun,
  FiMoon
} from "react-icons/fi";

import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";

import "./Header.css";

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem("portfolio-language", newLanguage);
  };

  const text = {
    pt: {
      home: "Início",
      about: "Sobre",
      skills: "Habilidades",
      projects: "Projetos",
      education: "Formação",
      contact: "Vamos conversar"
    },
    en: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      education: "Education",
      contact: "Let's talk"
    }
  };

  const t = text[language];

  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="header">
      <div className="header-container">

        <a href="#inicio" className="header-logo" onClick={fecharMenu}>
          Fabio<span>.</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        >
          {menuAberto ? <FiX /> : <FiMenu />}
        </button>

        <nav className={`header-nav ${menuAberto ? "active" : ""}`}>

          <a href="#inicio" onClick={fecharMenu}>{t.home}</a>
          <a href="#sobre" onClick={fecharMenu}>{t.about}</a>
          <a href="#habilidades" onClick={fecharMenu}>{t.skills}</a>
          <a href="#formacao" onClick={fecharMenu}>{t.education}</a>
          <a href="#projetos" onClick={fecharMenu}>{t.projects}</a>
          

          <div className="header-controls">
            <div className="language-selector">
            <button
                type="button"
                className={`language-option ${language === "pt" ? "selected" : ""}`}
                onClick={() => changeLanguage("pt")}
                aria-label="Português"
                title="Português"
            >
                <img
                src="https://flagcdn.com/w40/br.png"
                alt="Bandeira do Brasil"
                />
            </button>

            <button
                type="button"
                className={`language-option ${language === "en" ? "selected" : ""}`}
                onClick={() => changeLanguage("en")}
                aria-label="English"
                title="English"
            >
                <img
                src="https://flagcdn.com/w40/us.png"
                alt="Bandeira dos Estados Unidos"
                />
            </button>
            </div>

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Ativar modo claro"
                  : "Ativar modo escuro"
              }
              title={
                theme === "dark"
                  ? "Ativar modo claro"
                  : "Ativar modo escuro"
              }
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>

          </div>

          <a
            href="#contato"
            className="header-contact"
            onClick={fecharMenu}
          >
            {t.contact}
            <FiArrowUpRight />
          </a>

        </nav>
      </div>
    </header>
  );
}

export default Header;
