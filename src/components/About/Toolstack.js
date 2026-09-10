import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiVisualstudiocode,
  SiPostman,
  SiVercel,
  SiLinux,
  SiGithub,
} from "react-icons/si";

import { DiGit } from "react-icons/di";

function Toolstack() {
  const tools = [
    { icon: <SiPostman />, name: "Postman API" },
    { icon: <SiVisualstudiocode />, name: "VS Code" },
    { icon: <DiGit />, name: "Git Version Control" },
    { icon: <SiGithub />, name: "GitHub Actions" },
    { icon: <SiLinux />, name: "Linux / CLI" },
    { icon: <SiVercel />, name: "Vercel / Cloud" },
  ];

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tools.map((tool, idx) => (
        <Col xs={6} sm={4} md={3} lg={2} key={idx} className="tech-icons-col text-center">
          <div className="tech-icons">
            {tool.icon}
            <div className="tech-name">{tool.name}</div>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;

