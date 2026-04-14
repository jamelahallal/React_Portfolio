import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar expand="lg" fixed="top" className="navbar-custom"
      style={{ 
        backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255, 107, 157, 0.1)' : 'none',
        padding: scrolled ? '10px 0' : '20px 0',
        transition: 'all 0.3s ease'
      }}>
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-3">
          <span style={{ 
            color: scrolled ? 'transparent' : 'var(--primary)', 
            background: scrolled ? 'linear-gradient(135deg, var(--primary) 0%, var(--accent-green) 100%)' : 'none',
            WebkitBackgroundClip: scrolled ? 'text' : 'none',
            WebkitTextFillColor: scrolled ? 'transparent' : 'none',
            backgroundClip: scrolled ? 'text' : 'none',
          }}>
            Portfolio.
          </span>
        </Navbar.Brand>
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          style={{ border: `1px solid var(--primary)` }}
        />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            {['Home', 'About', 'Services', 'Gallery', 'Contact'].map((item) => (
              <Nav.Link 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                style={{ 
                  color: scrolled ? 'white' : 'var(--primary)', 
                  margin: '0 15px',
                  fontWeight: '500',
                  transition: 'color 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (!scrolled) e.target.style.color = 'var(--primary-dark)';
                  else e.target.style.color = 'var(--primary)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = scrolled ? 'white' : 'var(--primary)';
                }}
              >
                {item}
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;