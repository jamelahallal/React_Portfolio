import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => (
  <footer className="py-4 text-center" style={{ borderTop: '1px solid rgba(255,107,157,0.1)' }}>
    <Container>
      <p className="text-gray mb-0">Jamila Hallal © {new Date().getFullYear()}</p>
    </Container>
  </footer>
);

export default Footer;