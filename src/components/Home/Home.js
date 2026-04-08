import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home() {
  return (
    <section>

      {/* 🔥 HERO SECTION */}
      <Container
        fluid
        className="home-section"
        id="home"
        style={{ position: "relative", zIndex: 2 }}
      >
        <Particle />

        <Container className="home-content">
          <Row>

            {/* TEXT */}
            <Col md={7} className="home-header">

              <h1 className="heading">
                Hello{" "}
                <span className="wave">👋🏻</span>
              </h1>

              <h1 className="heading-name">
                I'm{" "}
                <strong className="main-name">
                  ASMAA ELFATEHY
                </strong>
              </h1>

              <div style={{ paddingTop: 20, textAlign: "left" }}>
                <Type />
              </div>

            </Col>

            {/* IMAGE */}
            <Col md={5}>
              <img
                src={homeLogo}
                alt="home"
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>

          </Row>
        </Container>
      </Container>

      {/* 🔥 ABOUT SECTION */}
      <div style={{ position: "relative", zIndex: 2 }}>
        <Home2 />
      </div>

      {/* 🔥 SOCIAL SECTION */}
      <Container
        fluid
        className="home-about-social-section"
        style={{ position: "relative", zIndex: 2 }}
      >
        <Container>
          <Row style={{ justifyContent: "center", paddingTop: "50px", paddingBottom: "80px" }}>
            <Col md={12} className="home-about-social">

              <h1>Find Me On</h1>

              <p>
                Feel free to <span className="purple">connect</span> with me
              </p>

              <ul className="home-about-social-links">

                <li className="social-icons">
                  <a
                    href="https://www.linkedin.com/in/asmaa-elfatehy-6b8a66341"
                    target="_blank"
                    rel="noreferrer"
                    className="icon-colour home-social-icons"
                  >
                    <FaLinkedinIn />
                  </a>
                </li>

                <li className="social-icons">
                  <a
                    href="https://www.instagram.com/asmaa_elfatehy"
                    target="_blank"
                    rel="noreferrer"
                    className="icon-colour home-social-icons"
                  >
                    <AiFillInstagram />
                  </a>
                </li>

                <li className="social-icons">
                  <a
                    href="https://github.com/aelfatehy1773-rgb"
                    target="_blank"
                    rel="noreferrer"
                    className="icon-colour home-social-icons"
                  >
                    <AiFillGithub />
                  </a>
                </li>

              </ul>

            </Col>
          </Row>
        </Container>
      </Container>

    </section>
  );
}

export default Home;
