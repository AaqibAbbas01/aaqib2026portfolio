import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import "./styles/Contact.css";

const Contact = () => {
  const whatsappLink =
    "https://wa.me/918178199664?text=Hi%20Aaqib%2C%20I%20have%20an%20enquiry.";

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:aaqibabbas92777@gmail.com" data-cursor="disable">
                aaqibabbas92777@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+918178199664" data-cursor="disable">
                +91 81781 99664
              </a>
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-whatsapp"
            >
              <span className="contact-whatsapp-icon">
                <FaWhatsapp />
              </span>
              <span className="contact-whatsapp-copy">
                <strong>WhatsApp for any enquiry</strong>
                <small>+91 81781 99664</small>
              </span>
            </a>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/AaqibAbbas01"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/aaqib-a-94373322b/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              WhatsApp <MdArrowOutward />
            </a>
            <a
              href="https://aaqib-ai.vercel.app/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Portfolio <MdArrowOutward />
            </a>
            <a
              href="/resume.html"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              Resume <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Aaqib Abbas</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
