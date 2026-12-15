
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

import dashboard from "../../assets/images/Projetos/sgp_dashboard.png";

import "./Projects.css";

function Projects() {
  const { language } = useLanguage();

  const text = {
    pt: {
      subtitle: "MEUS TRABALHOS",
      title: "Projetos",
      description:
        "Conheça alguns projetos que desenvolvi aplicando meus conhecimentos em desenvolvimento web.",
      projectName: "Sistema de Gestão de Projetos (SGP)",
      viewMore: "Ver mais",
    },
    en: {
      subtitle: "MY WORK",
      title: "Projects",
      description:
        "Explore some projects I developed applying my web development skills.",
      projectName: "Project Management System (SGP)",
      viewMore: "View more",
    },
  };

  const t = text[language] || text.pt;

  return (
    <section className="projects-section" id="projetos">
      <div className="projects-container">
        <div className="projects-heading">
          <span>{t.subtitle}</span>
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>

        <Link to="/projetos/sgp" className="project-preview-card">
          <div className="project-preview-image">
            <img src={dashboard} alt="Dashboard do sistema SGP" />
            <span className="project-preview-label">{t.viewMore}</span>
          </div>

          <div className="project-preview-info">
            <h3>{t.projectName}</h3>
          </div>
        </Link>
      </div>
    </section>
  );
}

export default Projects;
