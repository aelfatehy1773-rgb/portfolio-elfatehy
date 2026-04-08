import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  let date = new Date();
  let year = date.getFullYear();

  return (
    <Container fluid className="footer">
      <Row>

        {/* 🔥 TON NOM */}
        <Col md="4" className="footer-copywright">
          <h3>Designed and Developed by Asmaa Elfatehy</h3>
        </Col>

        {/* 🔥 COPYRIGHT */}
        <Col md="4" className="footer-copywright">
          <h3>Copyright © {year} AE</h3>
        </Col>

        {/* 🔥 TES LIENS */}
        <Col md="4" className="footer-body">
          <ul className="footer-icons">

            {/* GITHUB */}
            <li className="social-icons">
              <a
                href="https://github.com/aelfatehy1773-rgb"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <AiFillGithub />
              </a>
            </li>

            {/* LINKEDIN */}
            <li className="social-icons">
              <a
                href="https://www.linkedin.com/in/asmaa-elfatehy-6b8a66341"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />
              </a>
            </li>

            {/* INSTAGRAM */}
            <li className="social-icons">
              <a
                href="https://www.instagram.com/asmaa_elfatehy"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <AiFillInstagram />
              </a>
            </li>

          </ul>
        </Col>

      </Row>
    </Container>
  );
}

export default Footer;
