
import { useLanguage } from "../../context/LanguageContext";
import { FiBookOpen, FiCode } from "react-icons/fi";

import "./Formation.css";

function Formation() {
  const { language } = useLanguage();

  const text = {
    pt: {
      subtitle: "MINHA JORNADA",
      title: "Formação",
      description: "Minha trajetória acadêmica e profissional na área de tecnologia.",
      items: [
        {
          title: "Análise e Desenvolvimento de Sistemas",
          institution: "Faculdade Católica Paulista",
          period: "2024",
          status: "Concluído",
          icon: <FiBookOpen />,
        },
        {
          title: "Desenvolvimento Full Stack",
          institution: "Treina Recife",
          period: "Abril de 2026",
          status: "Concluído",
          icon: <FiCode />,
        },
      ],
    },
    en: {
      subtitle: "MY JOURNEY",
      title: "Education",
      description: "My academic and professional journey in technology.",
      items: [
        {
          title: "Systems Analysis and Development",
          institution: "Faculdade Católica Paulista",
          period: "2024",
          status: "Completed",
          icon: <FiBookOpen />,
        },
        {
          title: "Full Stack Development",
          institution: "Treina Recife",
          period: "April 2026",
          status: "Completed",
          icon: <FiCode />,
        },
      ],
    },
  };

  const t = text[language] || text.pt;

  return (
    <section className="formation-section" id="formacao">
      <div className="formation-container">
        <div className="formation-heading">
          <span>{t.subtitle}</span>
          <h2>{t.title}</h2>
          <p>{t.description}</p>
        </div>

        <div className="formation-list">
          {t.items.map((item, index) => (
            <article className="formation-card" key={index}>
              <div className="formation-icon">{item.icon}</div>

              <div className="formation-info">
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
                <span>{item.period}</span>
              </div>

              <span className="formation-status">{item.status}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Formation;
