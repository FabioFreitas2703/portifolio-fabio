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
      category: "Sistema de gerenciamento de projetos",
      projectDescription:
        "Sistema desenvolvido para administrar projetos, tarefas e usuários, com autenticação e controle de acesso.",
      viewMore: "Ver mais",
      
    },
    en: {
      subtitle: "MY WORK",
      title: "Projects",
      description:
        "Explore some projects I developed applying my web development skills.",
      category: "Project management system",
      projectDescription:
        "A system developed to manage projects, tasks and users, with authentication and access control.",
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
          <img src={dashboard} alt="Dashboard do sistema SGP" />

          <span className="project-preview-label">{t.viewMore}</span>
        </Link>
      </div>
    </section>
  );
}

export default Projects;
