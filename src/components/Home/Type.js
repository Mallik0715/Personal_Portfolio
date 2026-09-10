import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Backend Developer (Node.js · Spring Boot · FastAPI)",
          "RESTful API & Microservices Specialist",
          "WhatsApp Business API & Automation Engineer",
          "Database Architect (MySQL · PostgreSQL · MongoDB)",
          "Third-Party API & Payment Integrations",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 40,
        delay: 50,
      }}
    />
  );
}

export default Type;

