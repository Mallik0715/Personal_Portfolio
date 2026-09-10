import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";

import { FaLinkedinIn, FaServer, FaCodeBranch, FaShieldAlt, FaRocket } from "react-icons/fa";


function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        {/* Core Value Proposition */}
        <Row className="justify-content-center">
          <Col md={10} className="text-center mb-5">
            <h1 className="section-title">
              ENGINEERED FOR <span className="purple">SCALE, SECURITY &amp; SPEED</span>
            </h1>
            <p className="section-lead">
              I don't just write scripts — I architect dependable backend systems that handle real business traffic, process critical transactions, and automate complex workflows.
            </p>
          </Col>
        </Row>

        {/* 4 Core Services Pillars for Freelance Buyers */}
        <Row className="mb-5 g-4 justify-content-center">
          <Col lg={6} md={6}>
            <div className="service-feature-card">
              <div className="service-icon-wrapper">
                <FaServer />
              </div>
              <h3 className="service-title">RESTful APIs &amp; Microservices</h3>
              <p className="service-desc">
                Architecting high-throughput, well-documented REST APIs using <strong>Node.js / Express</strong> and <strong>Java Spring Boot</strong>. Built with layered architecture, JWT authentication, and strict validation.
              </p>
              <div className="tech-pills">
                <span>Node.js</span>
                <span>Spring Boot</span>
                <span>Express</span>
                <span>REST APIs</span>
                <span>JWT</span>
              </div>
            </div>
          </Col>

          <Col lg={6} md={6}>
            <div className="service-feature-card">
              <div className="service-icon-wrapper">
                <FaRocket />
              </div>
              <h3 className="service-title">FastAPI &amp; Async Python Services</h3>
              <p className="service-desc">
                Building lightweight, lightning-fast microservices with <strong>Python FastAPI</strong> and <strong>Pydantic</strong>. Optimized for async data processing, background jobs, and sub-50ms response latency.
              </p>
              <div className="tech-pills">
                <span>Python</span>
                <span>FastAPI</span>
                <span>Pydantic</span>
                <span>AsyncIO</span>
                <span>OpenAPI</span>
              </div>
            </div>
          </Col>

          <Col lg={6} md={6}>
            <div className="service-feature-card">
              <div className="service-icon-wrapper">
                <FaCodeBranch />
              </div>
              <h3 className="service-title">WhatsApp &amp; Workflow Automation</h3>
              <p className="service-desc">
                Deploying enterprise <strong>WhatsApp Business Cloud API</strong> automation bots, custom webhook handlers, and automated pipeline triggers that slash manual operations by over 80%.
              </p>
              <div className="tech-pills">
                <span>WhatsApp Cloud API</span>
                <span>Webhooks</span>
                <span>Bot Automation</span>
                <span>Cron Tasks</span>
              </div>
            </div>
          </Col>

          <Col lg={6} md={6}>
            <div className="service-feature-card">
              <div className="service-icon-wrapper">
                <FaShieldAlt />
              </div>
              <h3 className="service-title">Integrations &amp; Database Architecture</h3>
              <p className="service-desc">
                End-to-end integration of payment gateways (<strong>Stripe / Razorpay</strong>), third-party SaaS APIs, and optimized SQL/NoSQL database schemas with automated indexing and ORM mapping.
              </p>
              <div className="tech-pills">
                <span>MySQL</span>
                <span>PostgreSQL</span>
                <span>MongoDB</span>
                <span>Stripe API</span>
                <span>OAuth 2.0</span>
              </div>
            </div>
          </Col>
        </Row>

        {/* 4-Step Engineering Workflow */}
        <Row className="my-5">
          <Col md={12} className="text-center mb-4">
            <h2 className="section-title">
              DEVELOPMENT <span className="purple">WORKFLOW</span>
            </h2>
            <p className="section-lead">
              A structured engineering process ensuring on-time delivery, zero security flaws, and effortless frontend integration.
            </p>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <div className="workflow-step-card">
              <div className="workflow-number">01</div>
              <h4 className="workflow-title">Architecture &amp; Schema</h4>
              <p className="workflow-desc">
                Defining REST API contracts, database ER models, indexing strategies, and security requirements before writing code.
              </p>
            </div>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <div className="workflow-step-card">
              <div className="workflow-number">02</div>
              <h4 className="workflow-title">Modular Implementation</h4>
              <p className="workflow-desc">
                Writing clean, scalable services (Spring Boot, Node.js, FastAPI) with robust DTO validations and error middleware.
              </p>
            </div>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <div className="workflow-step-card">
              <div className="workflow-number">03</div>
              <h4 className="workflow-title">Rigorous Testing</h4>
              <p className="workflow-desc">
                Executing comprehensive Postman test suites, authentication checks, edge-case validation, and load benchmarks.
              </p>
            </div>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <div className="workflow-step-card">
              <div className="workflow-number">04</div>
              <h4 className="workflow-title">Deployment &amp; Handover</h4>
              <p className="workflow-desc">
                Containerizing with Docker, configuring cloud environments, and providing full Postman/Swagger documentation.
              </p>
            </div>
          </Col>
        </Row>

        {/* Why Clients Trust My Backend & Deliverables */}
        <Row className="align-items-center client-trust-section my-5">
          <Col md={8} className="home-about-description">
            <h2 style={{ fontSize: "2.2em" }}>
              WHY CLIENTS <span className="purple"> TRUST MY BACKEND WORK </span>
            </h2>
            <div className="home-about-body">
              <div className="trust-point">
                <span className="purple-bullet">✦</span>
                <div>
                  <strong>Complete Postman &amp; Swagger Documentation:</strong> Every API endpoint comes fully documented with sample requests, responses, and environment collections for your frontend team.
                </div>
              </div>
              <div className="trust-point">
                <span className="purple-bullet">✦</span>
                <div>
                  <strong>Enterprise-Grade Security:</strong> Built-in rate limiting, role-based access control (RBAC), bcrypt hashing, and parameterized queries against SQL injection.
                </div>
              </div>
              <div className="trust-point">
                <span className="purple-bullet">✦</span>
                <div>
                  <strong>Production-Tested Reliability:</strong> Real company experience delivering scalable solutions with modular codebases that are easy to maintain and expand.
                </div>
              </div>
              <div className="trust-point">
                <span className="purple-bullet">✦</span>
                <div>
                  <strong>Clear &amp; Rapid Communication:</strong> Fast turnaround times, proactive problem solving, and seamless deployment support.
                </div>
              </div>
            </div>
          </Col>
          <Col md={4} className="myAvtar text-center">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="Mallikarjun Milkuri" />
            </Tilt>
          </Col>
        </Row>


        {/* Social / Connect */}
        <Row>
          <Col md={12} className="home-about-social">
            <h1>READY TO BUILD YOUR BACKEND?</h1>
            <p>
              Let's discuss your API requirements, integrations, or automation project:
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Mallik0715"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  title="GitHub"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/mallikarjun-milkuri-a19537310/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  title="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/mr_mallik015"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                  title="Instagram"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;

