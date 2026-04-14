import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Projects = () => {
  const projects = [
    { 
      id: 1, 
      title: 'Family', 
      description: 'A dedicated trauma support platform designed to provide resources and community for soldiers returning from war.' 
    },
    { 
      id: 2, 
      title: 'Lost and Found', 
      description: 'A real-time item recovery system built for university campuses to help students track and find lost belongings.' 
    },
    { 
      id: 3, 
      title: 'Medicine Reminder', 
      description: 'A specialized mobile application featuring a simplified interface and automated alerts for Alzheimer patients.' 
    },
  ];

  return (
    <>
      <section id="gallery" className="dark-section-bg">
        <Container>
          <h2 className="text-center mb-5 display-5 fw-bold">
            <span className="gradient-text">Latest Projects</span>
          </h2>
          
          <Row className="justify-content-center">
            {projects.map((project) => (
              <Col md={4} key={project.id} className="mb-4">
                <div className="glow-hover d-flex flex-column justify-content-between">
                  <div>
                    <h4 className="mb-3 fw-bold" style={{ color: 'var(--primary)' }}>
                      {project.title}
                    </h4>
                    <p className="text-light">
                      {project.description}
                    </p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <div className="section-separator"></div>
    </>
  );
};

export default Projects;