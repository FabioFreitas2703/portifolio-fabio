
import {
  FiArrowUpRight,
  FiArrowDown,
  FiGithub,
  FiLinkedin
} from "react-icons/fi";

import { useLanguage } from "../../context/LanguageContext";

import fotoPerfil from "../../assets/images/foto-perfil.png";
import "./Hero.css";

function Hero() {
  const { language } = useLanguage();

  const text = {
    pt: {
      greeting: "Olá, eu sou",
      role: "Desenvolvedor Full Stack, colocar uma corzinha nesse modo claro hein",
      description:
        "Sou apaixonado por tecnologia e desenvolvimento web. Crio interfaces modernas e soluções que unem funcionalidade, organização e boas experiências para os usuários.",
      projects: "Ver projetos",
      contact: "Entre em contato",
      location: "Desenvolvedor de software"
    },
    en: {
      greeting: "Hello, I'm",
      role: "Full Stack Developer",
      description:
        "I'm passionate about technology and web development. I create modern interfaces and solutions that combine functionality, organization and great user experiences.",
      projects: "View projects",
      contact: "Get in touch",
      location: "Software developer"
    }
  };

  const t = text[language];

  return (
    <section className="hero" id="inicio">
      <div className="hero-container">

        <div className="hero-content">

          <span className="hero-greeting">
            {t.greeting}
          </span>

          <h1>
            Fabio Silva<span>.</span>
          </h1>

          <h2>{t.role}</h2>

          <p className="hero-description">
            {t.description}
          </p>

          <div className="hero-buttons">
            <a href="#projetos" className="hero-button primary">
              {t.projects}
              <FiArrowUpRight />
            </a>

            <a href="#contato" className="hero-button secondary">
              {t.contact}
            </a>
          </div>

          <div className="hero-social">
            <a
              href="https://github.com/FabioFreitas2703"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/analistafabiosilva/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
          </div>

        </div>

        <div className="hero-image-container">

          <div className="hero-image-decoration"></div>

          <img
            src={fotoPerfil}
            alt="Fabio Silva, desenvolvedor de software"
            className="hero-image"
          />

          <div className="hero-image-caption">
            <span></span>
            {t.location}
          </div>

        </div>

      </div>

      <a href="#sobre" className="hero-scroll">
        <FiArrowDown />
      </a>

    </section>
  );
}

export default Hero;
