import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <>
      <Particle />

      <Container fluid className="about-section">
        <Container>

          {/* 🔥 SECTION ABOUT */}
          <Row style={{ justifyContent: "center", padding: "10px" }}>

            <Col
              md={7}
              style={{
                paddingTop: "30px",
                paddingBottom: "50px",
              }}
            >
              <h1 style={{ fontSize: "2.2em", paddingBottom: "20px" }}>
                Know Who <strong className="purple">I'M</strong>
              </h1>

              {/* 🔥 TEXTE PERSONNALISÉ */}
              <p className="home-about-body">

                Hi Everyone 👋, I am{" "}
                <span className="purple">Asmaa Elfatehy</span>, a{" "}
                <span className="purple">Network Engineering student at ENSAS</span>.

                <br /><br />

                I am passionate about{" "}
                <b className="purple">Cybersecurity, Networking, and Artificial Intelligence</b>.

                <br /><br />

                I love working with{" "}
                <b className="purple">
                  Linux systems, Kali Linux, Python, and Network Security tools
                </b>.

                <br /><br />

                My main goal is to become a{" "}
                <b className="purple">Cybersecurity Engineer</b> and develop
                intelligent systems for threat detection like my project{" "}
                <b className="purple">CyberShield AI</b>.

                <br /><br />

                I am continuously learning and improving my skills to build
                secure and scalable systems.
              </p>

            </Col>

            {/* IMAGE */}
            <Col
              md={5}
              style={{ paddingTop: "100px" }}
              className="about-img"
            >
              <img src={laptopImg} alt="about" className="img-fluid" />
            </Col>

          </Row>

          {/* 🔥 SKILLS */}
          <h1 className="project-heading">
            Professional <strong className="purple">Skillset</strong>
          </h1>

          <Techstack />

          {/* 🔥 TOOLS */}
          <h1 className="project-heading">
            <strong className="purple">Tools</strong> I use
          </h1>

          <Toolstack />

          {/* 🔥 GITHUB */}
          <Github />

        </Container>
      </Container>
    </>
  );
}

export default About;