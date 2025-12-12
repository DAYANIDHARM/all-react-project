import { useState } from 'react';
import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { FiPhone, FiMenu, FiX } from 'react-icons/fi';
import SecondHero from './Page2';


const Webheader = () => {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  window.addEventListener('scroll', () => {
    setScrolled(window.scrollY > 50);
  });

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setExpanded(false);
  };
  
  return (
    <Navbar expand="lg" expanded={expanded} className={`navbar-custom ${scrolled ? 'scrolled' : ''}`}>
      <Container>
        <Navbar.Brand className="brand-logo">
          <span className="gold-text">Gourmet</span> Delight
        </Navbar.Brand>

        <Navbar.Toggle 
  onClick={() => setExpanded(!expanded)}
  aria-label="Toggle navigation"
  className="custom-toggler"
>
  {expanded ? <FiX size={24} color="white" /> : <FiMenu size={24} className="menu-icon" />}
</Navbar.Toggle>

        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link onClick={() => window.scrollTo(0, 0)}>Home</Nav.Link>
            <Nav.Link onClick={() => scrollTo('menu')}>Our Menu</Nav.Link>
            <Nav.Link onClick={() => scrollTo('gallery')}>Gallery</Nav.Link>
            <Nav.Link onClick={() => scrollTo('about')}>About Us</Nav.Link>
            <button className="nav-reservation-btn">
  <FiPhone className="me-2" />
  Book a Table
</button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Webheader;