import React from "react";
import Card from "react-bootstrap/Card";
import { FaCheckCircle } from "react-icons/fa";


function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify", fontSize: "1.1em", lineHeight: "1.8" }}>
            Hi there! I am <span className="purple">Mallikarjun Milkuri</span>, a dedicated{" "}
            <span className="purple">Backend Developer</span> based in Hyderabad, India, building production-grade backend systems and automation solutions for international clients and businesses.
            <br />
            <br />
            I specialize in architecting <strong>high-throughput RESTful APIs</strong>, designing <strong>database schemas</strong>, deploying <strong>microservices (Node.js, Spring Boot &amp; FastAPI)</strong>, and developing <strong>WhatsApp automation bots</strong>.
            <br />
            <br />
            When working with clients, my commitments are simple:
          </p>
          <ul style={{ listStyleType: "none", paddingLeft: "10px" }}>
            <li className="about-activity" style={{ marginBottom: "8px" }}>
              <FaCheckCircle className="purple me-2" /> <strong>Production-Ready Code:</strong> Modular, scalable, and strictly tested against edge cases.
            </li>
            <li className="about-activity" style={{ marginBottom: "8px" }}>
              <FaCheckCircle className="purple me-2" /> <strong>100% Documented APIs:</strong> Comprehensive Swagger / Postman collections ready for plug-and-play frontend usage.
            </li>
            <li className="about-activity" style={{ marginBottom: "8px" }}>
              <FaCheckCircle className="purple me-2" /> <strong>Transparent &amp; Rapid Turnaround:</strong> Daily updates, proactive communication, and on-time delivery.
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)", marginTop: "20px", fontStyle: "italic" }}>
            "I don't just write code; I architect dependable backend solutions that make businesses run faster and scale effortlessly."
          </p>
          <footer className="blockquote-footer">Mallikarjun Milkuri</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;

