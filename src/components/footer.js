import React from "react";
import "../styles/footer.css";
import { FaInstagram, FaEnvelope, FaWhatsapp, FaFacebook ,FaYoutube} from "react-icons/fa";

const Footer = () => {

  return (

    <div className="footer">

      <p>PERFECT Training and Fitness</p>

      <p style={{ fontSize:"14px"}}>Where fitness meets dedication. Join us to transform your body, strengthen your mind, and discover a healthier lifestyle.</p>

      <hr/>

      <p>&copy; {new Date().getFullYear()} | All rights Reserved</p>

      <p>Follow us</p>

      <div className="icons">
        <a
          href="https://instagram.com/_.willieeey"
          target="_blank"
          rel="noreferrer"
          className="icon"
        >
          <FaInstagram />
        </a>

        
        <a href="mailto:pranavpatl2003@gmail.com" className="icon">
          <FaEnvelope />
        </a>

        <a
          href="https://wa.me/7306786704"
          target="_blank"
          rel="noreferrer"
          className="icon"
        >
          <FaWhatsapp />
        </a>
        <a href="https://facebook.com" className="icon"
        > 

        <FaFacebook/>
        </a>

        <a href="https://youtube.com/perfect gym" className="icon"
        >

        <FaYoutube/>
          </a>

          
      </div>
    </div>
  );
};

export default Footer;
