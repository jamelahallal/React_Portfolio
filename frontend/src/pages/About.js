import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaCertificate, FaBriefcase } from 'react-icons/fa';

const About = () => {
  return (
    <>
    <section id="about" className="dark-section-bg">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} className="text-center">
            <h2 style={{ fontSize: '2.5rem' }}>
            <span className="gradient-text">About Me</span>
            </h2>
            <h3 className="mb-4" style={{ color: 'var(--text-gray)' }}>
              IT Student & Full Stack Developer
            </h3>
            <p className="text-gray">
              I'm an ambitious Information Technology student in my final year, passionate about building 
              innovative digital solutions.
            </p>
            <div className="d-flex gap-5 justify-content-center mt-4">
                <div className="text-center">
                    <FaBriefcase size={24} color="var(--primary)" />
                    <p className="mt-2 mb-0" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-light)' }}>
                      2+ Years
                    </p>
                    <small style={{ color: 'var(--text-gray)' }}>Experience</small>
                </div>
                <div className="text-center">
                    <FaCertificate size={24} color="var(--primary)" />
                    <p className="mt-2 mb-0" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-light)' }}>
                      10+
                    </p>
                    <small style={{ color: 'var(--text-gray)' }}>Certificates</small>
                </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  <div className="section-separator"></div>
    </>
  );
};

export default About; 