import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>

            <p className="home-about-body">
              Hi, I'm{" "}
              <b className="purple">Asmaa Elfatehy</b>, a passionate{" "}
              <b className="purple">Network Engineering student at ENSAS</b>.
              <br />
              <br />
              I am deeply interested in{" "}
              <b className="purple">Cybersecurity, Networking, and Artificial Intelligence</b>,
              and I enjoy exploring how technology can be used to build secure and intelligent systems.
              <br />
              <br />
              I have experience working with{" "}
              <i>
                <b className="purple">
                  Linux systems, Kali Linux, Python, and Networking tools
                </b>
              </i>
              , and I am continuously learning new technologies to improve my skills.
              <br />
              <br />
              My main focus is on developing{" "}
              <b className="purple">
                Cybersecurity solutions and AI-based threat detection systems
              </b>,
              like my project <b className="purple">CyberShield AI</b>.
              <br />
              <br />
              I am highly motivated to become a{" "}
              <b className="purple">Cybersecurity Engineer</b> and contribute to securing digital infrastructures.
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
