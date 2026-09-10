import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiJavascript1,
  DiReact,
  DiJava,
  DiPython,
  DiNodejs,
} from "react-icons/di";

import {
  SiTailwindcss,
  SiPostgresql,
  SiSpringboot,
  SiFastapi,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiRedux,
  SiDocker,
  SiPostman,
} from "react-icons/si";

function Techstack() {
  const techs = [
    { icon: <DiNodejs />, name: "Node.js" },
    { icon: <SiSpringboot />, name: "Spring Boot" },
    { icon: <SiFastapi />, name: "FastAPI" },
    { icon: <DiPython />, name: "Python" },
    { icon: <DiJava />, name: "Java" },
    { icon: <SiExpress />, name: "Express.js" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <SiPostgresql />, name: "PostgreSQL" },
    { icon: <SiMongodb />, name: "MongoDB" },
    { icon: <SiRedis />, name: "Redis Cache" },
    { icon: <DiReact />, name: "React.js" },
    { icon: <DiJavascript1 />, name: "JavaScript ES6+" },
    { icon: <SiRedux />, name: "Redux Toolkit" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <SiDocker />, name: "Docker" },
    { icon: <SiPostman />, name: "Postman API Testing" },
  ];

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {techs.map((tech, idx) => (
        <Col xs={6} sm={4} md={3} lg={2} key={idx} className="tech-icons-col text-center">
          <div className="tech-icons">
            {tech.icon}
            <div className="tech-name">{tech.name}</div>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;

