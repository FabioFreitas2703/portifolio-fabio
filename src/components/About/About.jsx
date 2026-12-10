
import {
  FiBookOpen,
  FiCode,
  FiMonitor
} from "react-icons/fi";

import { useLanguage } from "../../context/LanguageContext";

import "./About.css";

function About() {
  const { language } = useLanguage();

  const content = {
    pt: {
      subtitle: "CONHEÇA UM POUCO SOBRE MIM",
      title: "Sobre mim",
      description:
        "Sou profissional de tecnologia, formado em Análise e Desenvolvimento de Sistemas, com formação complementar em Full Stack. Tenho interesse no desenvolvimento de aplicações web, criação de interfaces modernas e construção de soluções eficientes.",
      secondDescription:
        "Busco aprimorar continuamente minhas habilidades e transformar conhecimentos técnicos em projetos funcionais, organizados e intuitivos.",
      cards: [
        {
          icon: <FiBookOpen />,
          title: "Formação",
          description: "Análise e Desenvolvimento de Sistemas"
        },
        {
          icon: <FiCode />,
          title: "Desenvolvimento",
          description: "Front-End e Back-End"
        },
        {
          icon: <FiMonitor />,
          title: "Foco profissional",
          description: "Desenvolvimento de aplicações web e Sistemas"
        }
      ]
    },
    en: {
      subtitle: "A LITTLE ABOUT ME",
      title: "About me",
      description:
        "I am a technology professional with a degree in Systems Analysis and Development and additional Full Stack training. I am interested in web application development, modern interfaces and building efficient solutions.",
      secondDescription:
        "I continuously work to improve my skills and transform technical knowledge into functional, organized and intuitive projects.",
      cards: [
        {
          icon: <FiBookOpen />,
          title: "Education",
          description: "Systems Analysis and Development"
        },
        {
          icon: <FiCode />,
          title: "Development",
          description: "Front-End and Back-End"
        },
        {
          icon: <FiMonitor />,
          title: "Professional focus",
          description: "Web application development"
        }
      ]
    }
  };

  const t = content[language];

  return (
    <section className="about" id="sobre">
      <div className="about-container">

        <div className="about-header">
          <span className="about-subtitle">{t.subtitle}</span>
          <h2>{t.title}<span>.</span></h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>{t.description}</p>
            <p>{t.secondDescription}</p>
          </div>

          <div className="about-cards">
            {t.cards.map((card, index) => (
              <div className="about-card" key={index}>
                <div className="about-card-icon">
                  {card.icon}
                </div>

                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
