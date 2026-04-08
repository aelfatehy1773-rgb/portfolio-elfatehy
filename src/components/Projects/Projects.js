import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

// 👉 ajoute tes images ici
import cyber from "../../Assets/Projects/logo.png";
import insta from "../../Assets/Projects/image.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />

      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Projects</strong>
        </h1>

        <p style={{ color: "white" }}>
          Here are some of my cybersecurity and development projects.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>

          {/* 🔥 CYBERSHIELD */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={cyber}
              isBlog={false}
              title="CyberShield AI"
              description="AI-powered cybersecurity dashboard for detecting network attacks using Machine Learning and Streamlit. Includes real-time monitoring and intelligent threat detection."
              ghLink="https://github.com/aelfatehy1773-rgb/cybershield"
              demoLink="https://cybershi.streamlit.app/"
            />
          </Col>

          {/* 🔥 INSTAGRAM CLONE */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={insta}
              isBlog={false}
              title="Instagram Clone"
              description="Full-stack web application inspired by Instagram, deployed on Railway. Includes authentication, posts, and real-time interaction."
              ghLink="https://github.com/aelfatehy1773-rgb/instagram"
              demoLink="https://instgram-production-17a6.up.railway.app"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
