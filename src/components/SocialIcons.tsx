import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  const whatsappLink =
    "https://wa.me/918178199664?text=Hi%20Aaqib%2C%20I%20have%20an%20enquiry.";

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/AaqibAbbas01"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/aaqib-a-94373322b/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            <FaWhatsapp />
          </a>
        </span>
      </div>
      <div className="floating-actions">
        <a
          className="whatsapp-button"
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          data-cursor="disable"
          aria-label="WhatsApp for enquiries"
        >
          <HoverLinks text="WHATSAPP" />
          <span>
            <FaWhatsapp />
          </span>
        </a>
        <a
          className="resume-button"
          href="/resume.html"
          target="_blank"
          rel="noreferrer"
          data-cursor="disable"
        >
          <HoverLinks text="RESUME" />
          <span>
            <TbNotes />
          </span>
        </a>
      </div>
    </div>
  );
};

export default SocialIcons;
