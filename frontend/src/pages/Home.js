import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa';

const Home = () => {
  return (
    <section id="home" className="d-flex align-items-center" style={{ minHeight: '100vh' }}>
      <Container className="text-center">
        <Row className="justify-content-center">
          <Col lg={10}>
            <p className="text-uppercase fw-bold" style={{ color: 'var(--primary)', letterSpacing: '3px' }}>
              Hello, It's Me
            </p>
            <h1 className="display-1 fw-bold mb-3">
              Jamila <span className="gradient-text">Hallal</span>
            </h1>
            <p className="h4 fw-light mb-5 text-gray">
              Website and Mobile Application Developer
            </p>
            <Button href="#gallery" className="btn-primary-custom">
              Explore Work <FaArrowRight className="ms-2" />
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Home;