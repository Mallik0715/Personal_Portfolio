import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { FaTools, FaExclamationTriangle, FaChartLine } from "react-icons/fa";
import { SiFiverr } from "react-icons/si";


function ProjectCards(props) {
  return (
    <Card className={`project-card-view ${props.isFeatured ? "featured-case-study" : ""}`}>
      {props.isFeatured && (
        <div className="featured-badge">
          ⭐ <span>Featured Case Study</span>
        </div>
      )}
      <div className="card-image-wrapper">
        <Card.Img variant="top" src={props.imgPath} alt={props.title} className="case-study-img" />
        {props.category && <span className="project-category-tag">{props.category}</span>}
      </div>

      <Card.Body className="d-flex flex-column text-start">
        <Card.Title className="case-study-title">{props.title}</Card.Title>

        {/* Structured Case Study Sections */}
        {props.challenge && (
          <div className="case-study-block">
            <div className="case-study-label text-warning">
              <FaExclamationTriangle className="me-1" /> <strong>The Challenge</strong>
            </div>
            <p className="case-study-text">{props.challenge}</p>
          </div>
        )}

        {props.solution && (
          <div className="case-study-block">
            <div className="case-study-label text-info">
              <FaTools className="me-1" /> <strong>Backend Architecture &amp; Solution</strong>
            </div>
            <p className="case-study-text">{props.solution}</p>
          </div>
        )}

        {props.impact && (
          <div className="case-study-block impact-block">
            <div className="case-study-label text-success">
              <FaChartLine className="me-1" /> <strong>Result &amp; Impact</strong>
            </div>
            <p className="case-study-text">{props.impact}</p>
          </div>
        )}

        {/* Tech Stack Tags */}
        {props.technologies && props.technologies.length > 0 && (
          <div className="case-study-tech-tags my-3">
            {props.technologies.map((tech, idx) => (
              <span key={idx} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-auto pt-3 d-flex flex-wrap gap-2">
          {props.ghLink && (
            <Button variant="primary" href={props.ghLink} target="_blank" className="btn-sm case-btn">
              <BsGithub /> &nbsp; GitHub
            </Button>
          )}

          {props.demoLink && (
            <Button
              variant="outline-light"
              href={props.demoLink}
              target="_blank"
              className="btn-sm case-btn"
            >
              <CgWebsite /> &nbsp; Live Demo
            </Button>
          )}

          <Button
            variant="outline-warning"
            href="https://www.linkedin.com/in/mallikarjun-milkuri-a19537310/"
            target="_blank"
            className="btn-sm case-btn ms-auto"
            title="Inquire about this project"
          >
            <SiFiverr /> &nbsp; Order Similar
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
export default ProjectCards;

