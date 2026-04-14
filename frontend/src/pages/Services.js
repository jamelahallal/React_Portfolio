import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGlobe, FaShoppingCart, FaMobileAlt } from 'react-icons/fa';

const Services = () => {
  const services = [
    { icon: <FaGlobe size={40} />, title: 'Informative Websites', desc: 'I build clean, modern websites that showcase products or share information clearly.' },
    { icon: <FaShoppingCart size={40} />, title: 'E-Commerce Solutions', desc: 'I create complete e-commerce platforms with client and admin dashboards.' },
    { icon: <FaMobileAlt size={40} />, title: 'Mobile Applications', desc: 'I develop mobile apps for both iOS and Android with modern design.' },
  ];

  return (
    <>
      <section id="services" className="dark-section-bg">
        <Container>
          <h2 className="text-center mb-5 display-5"><span className="gradient-text">My Services</span></h2>
          <Row>
            {services.map((service, index) => (
              <Col md={4} key={index} className="mb-4 text-center">
                <div className="glow-hover">
                  <div className="mb-4" style={{ color: 'var(--primary)' }}>{service.icon}</div>
                  <h3 className="h4 mb-3 text-light">{service.title}</h3>
                  <p className="text-gray">{service.desc}</p>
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

export default Services;