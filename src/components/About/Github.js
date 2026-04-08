import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";

function Github() {
  return (
    <Row
      style={{
        justifyContent: "center",
        paddingBottom: "20px",
        color: "white",
      }}
    >
      <h1 className="project-heading pb-4">
        My <strong className="purple">GitHub Activity</strong>
      </h1>

      <p style={{ textAlign: "center", marginBottom: "20px" }}>
        Here is a snapshot of my coding contributions and activity.
      </p>

      <GitHubCalendar
        username="aelfatehy1773-rgb"   // 🔥 TON GITHUB
        blockSize={20}
        blockMargin={5}
        color="#ff2e2e"   // 🔴 style cyber
        fontSize={14}
      />
    </Row>
  );
}

export default Github;
