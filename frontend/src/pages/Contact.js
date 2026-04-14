import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  const info = [
    { icon: FaEnvelope, text: 'jamela.hallal45@gmail.com', title: 'Email' },
    { icon: FaPhone, text: '+961 70743060', title: 'Phone' },
    { icon: FaMapMarkerAlt, text: 'Beirut, Lebanon', title: 'Location' },
  ];

  return (
    <section id="contact" className="dark-section-bg">
      <Container>
        <h2 className="text-center mb-5 display-5"><span className="gradient-text">Get In Touch</span></h2>
        <Row className="justify-content-center">
          <Col lg={6} className="bg-card-section p-4 rounded-4">
            {info.map((item, idx) => (
              <div key={idx} className="glow-hover d-flex align-items-center p-3 mb-3" style={{height: 'auto'}}>
                <div className="contact-card"><item.icon size={25} /></div>
                <div>
                  <h6 className="mb-1 text-gray small">{item.title}</h6>
                  <p className="mb-0 fw-bold text-light">{item.text}</p>
                </div>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;