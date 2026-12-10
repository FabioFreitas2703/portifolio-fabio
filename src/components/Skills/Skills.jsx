
import {
  FiMonitor,
  FiServer,
  FiDatabase,
  FiTool
} from "react-icons/fi";

import { useLanguage } from "../../context/LanguageContext";

import html from "../../assets/images/tecnologias/devicon-html5.svg";
import css from "../../assets/images/tecnologias/skill-icons-css.svg";
import javascript from "../../assets/images/tecnologias/logos-javascript.svg";
import react from "../../assets/images/tecnologias/logos-react.svg";
import bootstrap from "../../assets/images/tecnologias/logos-bootstrap.svg";

import java from "../../assets/images/tecnologias/devicon-java.svg";
import spring from "../../assets/images/tecnologias/devicon-spring.svg";
import php from "../../assets/images/tecnologias/material-icon-theme-php.svg";
import python from "../../assets/images/tecnologias/devicon-python.svg";

import mysql from "../../assets/images/tecnologias/logos-mysql.svg";

import git from "../../assets/images/tecnologias/logos-git-icon.svg";
import github from "../../assets/images/tecnologias/bi-github.svg";

import "./Skills.css";

function Skills() {
  const { language } = useLanguage();

  const content = {
    pt: {
      subtitle: "CONHECIMENTOS TÉCNICOS",
      title: "Minhas habilidades",
      description:
        "Tecnologias e ferramentas utilizadas no desenvolvimento de aplicações e soluções web.",
      categories: [
        {
          icon: <FiMonitor />,
          title: "Front-End",
          skills: [
            { name: "HTML5", image: html },
            { name: "CSS3", image: css },
            { name: "JavaScript", image: javascript },
            { name: "React", image: react },
            { name: "Bootstrap", image: bootstrap }
          ]
        },
        {
          icon: <FiServer />,
          title: "Back-End",
          skills: [
            { name: "Java", image: java },
            { name: "Spring Boot", image: spring },
            { name: "PHP", image: php },
            { name: "Python", image: python }
          ]
        },
        {
          icon: <FiDatabase />,
          title: "Banco de Dados",
          skills: [
            { name: "MySQL", image: mysql },
           
          ]
        },
        {
          icon: <FiTool />,
          title: "Ferramentas",
          skills: [
            { name: "Git", image: git },
            { name: "GitHub", image: github }
          ]
        }
      ]
    },
    en: {
      subtitle: "TECHNICAL KNOWLEDGE",
      title: "My skills",
      description:
        "Technologies and tools used in application development and web solutions.",
      categories: [
        {
          icon: <FiMonitor />,
          title: "Front-End",
          skills: [
            { name: "HTML5", image: html },
            { name: "CSS3", image: css },
            { name: "JavaScript", image: javascript },
            { name: "React", image: react },
            { name: "Bootstrap", image: bootstrap }
          ]
        },
        {
          icon: <FiServer />,
          title: "Back-End",
          skills: [
            { name: "Java", image: java },
            { name: "Spring Boot", image: spring },
            { name: "PHP", image: php },
            { name: "Python", image: python }
          ]
        },
        {
          icon: <FiDatabase />,
          title: "Databases",
          skills: [
            { name: "MySQL", image: mysql },
            
          ]
        },
        {
          icon: <FiTool />,
          title: "Tools",
          skills: [
            { name: "Git", image: git },
            { name: "GitHub", image: github }
          ]
        }
      ]
    }
  };

  const t = content[language];

  return (
    <section className="skills" id="habilidades">
      <div className="skills-container">

        <div className="skills-header">
          <span className="skills-subtitle">{t.subtitle}</span>
          <h2>{t.title}<span>.</span></h2>
          <p>{t.description}</p>
        </div>

        <div className="skills-grid">
          {t.categories.map((category, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-card-header">
                <div className="skill-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <img
                      src={skill.image}
                      alt={`Logo ${skill.name}`}
                      className="skill-logo"
                    />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
