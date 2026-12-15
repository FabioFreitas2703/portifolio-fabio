import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";
import { useEffect } from "react";

import {
  FiArrowLeft,
  FiGithub,
  FiExternalLink,
  FiCheckCircle,
} from "react-icons/fi";

import dashboard from "../../assets/images/Projetos/sgp_dashboard.png";
import projetos from "../../assets/images/Projetos/tela_projetos.png";
import tarefas from "../../assets/images/Projetos/tela_tarefas.png";
import usuarios from "../../assets/images/Projetos/tela_usuarios.png";

import "./ProjectDetails.css";

function ProjectDetails() {
  const { language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const text = {
    pt: {
      back: "Voltar aos projetos",
      subtitle: "PROJETO EM DESTAQUE",
      title: "Sistema de Gerenciamento de Projetos",
      description:
        "O SGP é um sistema web desenvolvido para facilitar o gerenciamento de projetos, tarefas e usuários, oferecendo uma interface organizada e controle de acesso.",
      overview: "Sobre o projeto",
      overviewText:
        "O sistema foi desenvolvido como projeto prático de desenvolvimento Full Stack, integrando uma aplicação React com uma API REST construída em Java e Spring Boot.",
      features: "Principais funcionalidades",
      items: [
        "Autenticação de usuários com JWT",
        "Gerenciamento de projetos",
        "Cadastro e acompanhamento de tarefas",
        "Controle de usuários e permissões",
        "Organização de tarefas por prioridade e status",

      ],
      technologies: "Tecnologias utilizadas",
      gallery: "Capturas de tela do sistema",
      code: "Ver código-fonte",
      dashboard: "Dashboard do SGP",
      projects: "Gerenciamento de projetos",
      tasks: "Gerenciamento de tarefas",
      users: "Gerenciamento de usuários",
      backToProjects: "Voltar aos projetos",

    },
    en: {
      back: "Back to projects",
      subtitle: "FEATURED PROJECT",
      title: "Project Management System",
      description:
        "SGP is a web system developed to simplify project, task and user management, offering an organized interface and access control.",
      overview: "About the project",
      overviewText:
        "The system was developed as a practical Full Stack project, integrating a React application with a REST API built using Java and Spring Boot.",
      features: "Main features",
      items: [
        "JWT user authentication",
        "Project management",
        "Task registration and tracking",
        "User and permission management",
        "Task organization by priority and status",
      ],
      technologies: "Technologies used",
      gallery: "System screenshots",
      code: "View source code",
      dashboard: "SGP dashboard",
      projects: "Project management",
      tasks: "Task management",
      users: "User management",
      backToProjects: "Back to projects",
    },
  };

  const t = text[language] || text.pt;

  return (
    <main className="project-details">
      <div className="project-details-container">
        <Link to="/#projetos" className="back-link">
          <FiArrowLeft />
          {t.backToProjects}
        </Link>

        <header className="project-details-header">
          <span>{t.subtitle}</span>
          <h1>SGP — {t.title}</h1>
          <p>{t.description}</p>
        </header>

        <section className="project-details-overview">
          <h2>{t.overview}</h2>
          <p>{t.overviewText}</p>
        </section>

        <section className="project-details-features">
          <h2>{t.features}</h2>

          <ul>
            {t.items.map((item, index) => (
              <li key={index}>
                <FiCheckCircle />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="project-details-technologies">
          <h2>{t.technologies}</h2>

          <div className="project-technologies">
            <span>React</span>
            <span>Java 21</span>
            <span>Spring Boot</span>
            <span>Spring Security</span>
            <span>JWT</span>
            <span>H2 Database</span>
            <span>Bootstrap</span>
            <span>Axios</span>
            <span>React Router</span>
          </div>
        </section>

        <section className="project-details-gallery">
          <h2>{t.gallery}</h2>

          <div className="details-gallery-grid">
            <figure>
              <img src={dashboard} alt={t.dashboard} />
              <figcaption>{t.dashboard}</figcaption>
            </figure>

            <figure>
              <img src={projetos} alt={t.projects} />
              <figcaption>{t.projects}</figcaption>
            </figure>

            <figure>
              <img src={tarefas} alt={t.tasks} />
              <figcaption>{t.tasks}</figcaption>
            </figure>

            <figure>
              <img src={usuarios} alt={t.users} />
              <figcaption>{t.users}</figcaption>
            </figure>
          </div>
        </section>

        <a
          href="https://github.com/FabioFreitas2703/SGP"
          target="_blank"
          rel="noopener noreferrer"
          className="project-github-link"
        >
          <FiGithub />
          {t.code}
          <FiExternalLink />
        </a>
      </div>
    </main>
  );
}

export default ProjectDetails;
