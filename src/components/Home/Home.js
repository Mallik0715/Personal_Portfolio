import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import { FaBolt, FaShieldAlt, FaRobot, FaDatabase } from "react-icons/fa";
import { SiFiverr } from "react-icons/si";


function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <div className="hero-badge mb-3">
                <span className="badge-pulse"></span>
                <span>Available for Freelance & Backend Contracts</span>
              </div>

              <h1 className="heading">
                Hi, I'm <strong className="main-name">MALLIKARJUN MILKURI</strong>
              </h1>

              <h2 className="hero-subheading">
                Backend Developer &bull; <span className="purple">Node.js, Spring Boot &amp; FastAPI</span>
              </h2>

              <p className="hero-description">
                I build <strong>scalable REST APIs</strong>, high-performance <strong>backend architectures</strong>, third-party integrations, and <strong>business automation bots</strong> that power fast, reliable web and mobile applications.
              </p>

              <div className="typewriter-container">
                <Type />
              </div>

              {/* Immediate Fiverr & Client CTA buttons */}
              <div className="hero-cta-group">
                <a
                  href="https://www.linkedin.com/in/mallikarjun-milkuri-a19537310/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary hero-btn hero-btn-primary"
                >
                  <SiFiverr className="me-2" style={{ fontSize: "1.3em" }} /> Hire Me / Contact
                </a>
                <Link
                  to="/project"
                  className="btn btn-outline-light hero-btn hero-btn-secondary"
                >
                  <AiOutlineFundProjectionScreen className="me-2" style={{ fontSize: "1.2em" }} /> View Case Studies
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="trust-badges-grid">
                <div className="trust-badge-item">
                  <FaBolt className="trust-icon" />
                  <span>High-Throughput APIs</span>
                </div>
                <div className="trust-badge-item">
                  <FaRobot className="trust-icon" />
                  <span>WhatsApp &amp; Workflow Automation</span>
                </div>
                <div className="trust-badge-item">
                  <FaDatabase className="trust-icon" />
                  <span>Database &amp; SQL Tuning</span>
                </div>
                <div className="trust-badge-item">
                  <FaShieldAlt className="trust-icon" />
                  <span>Secure JWT &amp; Microservices</span>
                </div>
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }} className="text-center">
              <img
                src={homeLogo}
                alt="Backend Developer illustration"
                className="img-fluid hero-illustration"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;

