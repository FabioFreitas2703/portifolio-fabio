
import { useLanguage } from "../../context/LanguageContext";

import {
  FiMail,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";

import "./Contact.css";

function Contact() {
  const { language } = useLanguage();

  const text = {
    pt: {
      title: "Vamos conversar?",
      description:
        "Estou aberto a oportunidades profissionais e novas conexões na área de tecnologia.",
      email: "E-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
      rights: "Todos os direitos reservados.",
    
    },
    en: {
      title: "Let's talk?",
      description:
        "I'm open to professional opportunities and new connections in technology.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      rights: "All rights reserved.",
    },
  };

  const t = text[language] || text.pt;

  return (
    <footer className="contact-footer" id="contato">
      <div className="footer-container">

        <div className="footer-content">
          <h2>{t.title}</h2>
          <p>{t.description}</p>

          <div className="footer-social">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=fabiosfreitas2703@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.email}
              title={t.email}
            >
              <FiMail />
            </a>

            <a
              href="https://www.linkedin.com/in/fabiosfreitas/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.linkedin}
              title={t.linkedin}
            >
              <FiLinkedin />
            </a>

            <a
              href="https://github.com/FabioFreitas2703"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.github}
              title={t.github}
            >
              <FiGithub />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Fabio Silva.
            {" "}{t.rights}
          </p>

          <span>{t.developed}</span>
        </div>

      </div>
    </footer>
  );
}

export default Contact;
