import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">

          {/* 🔥 MAIN TEXT */}
          <p style={{ textAlign: "justify" }}>
            Hello 👋, I am{" "}
            <span className="purple">ASMAA ELFATEHY</span> from{" "}
            <span className="purple">Beni Mellal</span>.
            <br />
            I am a{" "}
            <span className="purple">Network and Systems Engineering student</span>{" "}
            at <span className="purple">ENSAS</span>.
            <br />
            <br />

            I hold a{" "}
            <span className="purple">Baccalaureate in Electrical Engineering</span>{" "}
            and completed{" "}
            <span className="purple">TSI preparatory classes</span>.
            <br />
            <br />

            I am passionate about{" "}
            <span className="purple">
              Cybersecurity, Networking, and Intelligent Systems
            </span>.
            <br />
            I am especially interested in{" "}
            <span className="purple">
              system security, attack detection, and AI-based solutions
            </span>.
            <br />
            <br />

            My goal is to become a{" "}
            <span className="purple">Cybersecurity Engineer</span>{" "}
            and contribute to building secure and reliable digital infrastructures.
          </p>

          {/* 🔥 ACTIVITIES */}
          <ul>
            <li className="about-activity">
              <ImPointRight /> Cybersecurity & Ethical Hacking 🔐
            </li>
            <li className="about-activity">
              <ImPointRight /> Networking & System Administration 🌐
            </li>
            <li className="about-activity">
              <ImPointRight /> AI for Threat Detection 🤖
            </li>
          </ul>

          {/* 🔥 QUOTE */}
          <p style={{ color: "rgb(155 126 172)" }}>
            "Building secure and intelligent systems for a safer digital world."
          </p>

          <footer className="blockquote-footer">
            ASMAA ELFATEHY
          </footer>

        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
