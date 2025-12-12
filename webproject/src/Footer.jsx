import { Container, Row, Col } from 'react-bootstrap';
import { FiClock, FiPhone, FiMail, FiMapPin, FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col lg={4} className="mb-4 mb-lg-0">
            <h4 className="footer-brand">Gourmet Delight</h4>
            <p className="footer-text">
              Award-winning cuisine blending tradition and innovation since 2010.
            </p>
            <div className="social-icons">
              <a href="#"><FiInstagram /></a>
              <a href="#"><FiFacebook /></a>
              <a href="#"><FiTwitter /></a>
            </div>
          </Col>

          <Col lg={4} className="mb-4 mb-lg-0">
            <h5 className="footer-title">Contact</h5>
            <ul className="footer-list">
              <li>
                <FiMapPin className="footer-icon" />
                <span>123 Gourmet Street, Foodville</span>
              </li>
              <li>
                <FiPhone className="footer-icon" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <FiMail className="footer-icon" />
                <span>reservations@gourmetdelight.com</span>
              </li>
            </ul>
          </Col>

          <Col lg={4}>
            <h5 className="footer-title">Hours</h5>
            <ul className="footer-hours">
              <li>
                <span>Monday - Thursday</span>
                <span>5PM - 10PM</span>
              </li>
              <li>
                <span>Friday - Saturday</span>
                <span>5PM - 11PM</span>
              </li>
              <li>
                <span>Sunday</span>
                <span>11AM - 9PM</span>
              </li>
            </ul>
          </Col>
          <Col lg={4}>
            <h5 className="footer-title">Hours</h5>
            <ul className="footer-hours">
              <li>
                <span>Monday - Thursday</span>
                <span>5PM - 10PM</span>
              </li>
              <li>
                <span>Friday - Saturday</span>
                <span>5PM - 11PM</span>
              </li>
              <li>
                <span>Sunday</span>
                <span>11AM - 9PM</span>
              </li>
            </ul>
          </Col>
        </Row>

        <Row className="copyright">
          <Col className="text-center">
            © {new Date().getFullYear()} Gourmet Delight. All rights reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;