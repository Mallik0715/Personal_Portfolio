import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";

import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import ems from "../../Assets/Projects/ems.jpg";
import password from "../../Assets/Projects/Password.png";
import ecom from "../../Assets/Projects/ecom.jpeg";
import chatify from "../../Assets/Projects/chatify.png";
import codeEditor from "../../Assets/Projects/codeEditor.png";
import zomato from "../../Assets/Projects/Zomato-Clone.png";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const projectList = [
    {
      id: "whatsapp",
      filterType: "automation",
      imgPath: chatify,
      isFeatured: true,
      category: "⭐ Flagship Case Study · Bot & Automation",
      title: "WhatsApp Business API Automation Platform",
      challenge: "Businesses were losing inbound sales leads and customer retention due to slow manual response times and support bottlenecks during off-hours.",
      solution: "Architected an event-driven webhook processing backend using Node.js, Express, and Meta's WhatsApp Cloud API. Implemented stateful conversational flow trees, automated reply templates, interactive menu options, MySQL transaction logging, and Redis session caching for high-speed retrieval.",
      impact: "Automated 80%+ of repetitive inbound queries, cut average response time from hours to <800ms, and scaled reliably across thousands of message events per day.",
      technologies: ["Node.js", "Express", "WhatsApp Cloud API", "REST APIs", "MySQL", "Redis", "Webhooks"],
      ghLink: "https://github.com/Mallik0715",
    },
    {
      id: "spring-ems",
      filterType: "backend",
      imgPath: ems,
      isFeatured: false,
      category: "Enterprise REST API · Microservices Architecture",
      title: "Scalable Enterprise Resource & Employee API",
      challenge: "Multi-department organization needed a secured, multi-tenant backend API with strict Role-Based Access Control (RBAC), automated audit logs, and complex relational data queries.",
      solution: "Designed a multi-layered Spring Boot REST API utilizing Spring Security with stateless JWT token authentication, JPA/Hibernate ORM mappings, pagination filters, comprehensive DTO data validation, and automated global exception handling.",
      impact: "Delivered 100% data consistency across 20+ relational tables, eliminated unauthorized endpoint access, and provided complete Postman collections for rapid client integration.",
      technologies: ["Java", "Spring Boot", "Spring Security (JWT)", "Hibernate / JPA", "MySQL", "Postman", "REST APIs"],
      ghLink: "https://github.com/Mallik0715/Employee_Management_System",
    },
    {
      id: "fastapi",
      filterType: "backend",
      imgPath: codeEditor,
      isFeatured: false,
      category: "High-Speed Microservice · Python FastAPI",
      title: "Asynchronous Data Processing & REST Microservice",
      challenge: "A legacy synchronous backend was experiencing high CPU overhead and unacceptable latency spikes (>350ms) during concurrent data ingestion.",
      solution: "Re-engineered the service using Python FastAPI with asynchronous non-blocking request handlers, Pydantic type validation models, async PostgreSQL connection pooling, background worker queues, and automated OpenAPI documentation.",
      impact: "Reduced average API response latency by 85% to <45ms, processed concurrent payload streams seamlessly, and eliminated runtime schema validation errors.",
      technologies: ["Python", "FastAPI", "Pydantic", "PostgreSQL", "AsyncIO", "Docker", "Swagger/OpenAPI"],
      ghLink: "https://github.com/Mallik0715",
    },
    {
      id: "integrations",
      filterType: "automation",
      imgPath: zomato,
      isFeatured: false,
      category: "API Integrations · Payment Gateway & Webhooks",
      title: "Unified Third-Party API & Payment Engine",
      challenge: "Integrating multiple third-party providers (Stripe payments, Google OAuth, SMS gateways) often resulted in webhook failures, race conditions, and unhandled chargebacks.",
      solution: "Built an idempotent event middleware with cryptographically verified webhook listeners, automated retry mechanisms, unified error normalization, and MongoDB transactional ledger tracking.",
      impact: "Achieved 100% reliable payment event processing with zero duplicate charges and automated real-time transaction receipt dispatches.",
      technologies: ["Node.js", "Express", "Stripe API", "OAuth 2.0", "Webhooks", "MongoDB", "REST APIs"],
      ghLink: "https://github.com/Mallik0715",
    },
    {
      id: "fullstack-ecom",
      filterType: "fullstack",
      imgPath: ecom,
      isFeatured: false,
      category: "Full-Stack Web App · React + Spring Boot Backend",
      title: "Modern E-Commerce SaaS Platform",
      challenge: "Client required an end-to-end e-commerce store with synchronized product inventory, dynamic shopping cart lifecycle, search filtering, and administrator analytics.",
      solution: "Engineered a responsive React.js frontend with Redux Toolkit and Tailwind CSS, tightly integrated with a Spring Boot REST API for inventory synchronization, order state transitions, and Postman-tested endpoints.",
      impact: "Delivered full-stack solution with instant state synchronization, mobile-optimized checkout flow, and sub-second catalog search.",
      technologies: ["React.js", "Spring Boot", "Redux Toolkit", "Tailwind CSS", "MySQL", "Postman", "REST APIs"],
      ghLink: "https://github.com/Mallik0715/EcomProject",
    },
    {
      id: "password-tool",
      filterType: "fullstack",
      imgPath: password,
      isFeatured: false,
      category: "Frontend & Cryptographic Security",
      title: "Cryptographic Key & Password Engine",
      challenge: "Developers and security teams needed an instant, verifiable generator for cryptographically strong passwords, API tokens, and secrets with custom entropy settings.",
      solution: "Developed an interactive React application utilizing the native Web Crypto API for true pseudo-random entropy generation, real-time character strength analysis, and safe clipboard integration.",
      impact: "Zero-latency client-side security tool ensuring secrets are generated directly in browser memory without sending credentials over the network.",
      technologies: ["React.js", "Web Crypto API", "Tailwind CSS", "JavaScript ES6+", "Shadcn/UI"],
      ghLink: "https://github.com/Mallik0715/Random_Password_Generaotor",
    },
  ];

  const filteredProjects = activeFilter === "all"
    ? projectList
    : projectList.filter((p) => p.filterType === activeFilter);

  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <div className="text-center mb-4">
          <h1 className="project-heading">
            Client &amp; Production <strong className="purple">Case Studies</strong>
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1.1rem", maxWidth: "760px", margin: "0 auto" }}>
            Real-world backend architectures, high-speed REST APIs, third-party integrations, and automation systems built for reliability, scale, and measurable business impact.
          </p>

          {/* Interactive Filter Pills */}
          <div className="project-filter-group mt-4 mb-3">
            <button
              className={`project-filter-btn ${activeFilter === "all" ? "active" : ""}`}
              onClick={() => setActiveFilter("all")}
            >
              All Projects ({projectList.length})
            </button>
            <button
              className={`project-filter-btn ${activeFilter === "backend" ? "active" : ""}`}
              onClick={() => setActiveFilter("backend")}
            >
              Backend &amp; REST APIs
            </button>
            <button
              className={`project-filter-btn ${activeFilter === "automation" ? "active" : ""}`}
              onClick={() => setActiveFilter("automation")}
            >
              WhatsApp &amp; Automation
            </button>
            <button
              className={`project-filter-btn ${activeFilter === "fullstack" ? "active" : ""}`}
              onClick={() => setActiveFilter("fullstack")}
            >
              Full-Stack Systems
            </button>
          </div>
        </div>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }} className="g-4">
          {filteredProjects.map((project) => (
            <Col lg={6} md={12} key={project.id} className="project-card">
              <ProjectCard
                imgPath={project.imgPath}
                isFeatured={project.isFeatured}
                category={project.category}
                title={project.title}
                challenge={project.challenge}
                solution={project.solution}
                impact={project.impact}
                technologies={project.technologies}
                ghLink={project.ghLink}
                demoLink={project.demoLink}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;


