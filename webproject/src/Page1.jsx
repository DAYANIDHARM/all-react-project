import { Container, Button, Image } from 'react-bootstrap';
import { FiClock, FiPhone, FiMapPin } from 'react-icons/fi';
import heroImage from './image/hero-image.avif';
import signaturee from './image/signature.png';

const HeroSection = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-image"></div>
      
      <Container className="hero-content">
        <div className="hero-text">
          <div className="hero-subtitle">EXQUISITE DINING EXPERIENCE</div>
          
          <h1 className="hero-title">
            Discover the Art of <span>Fine Cuisine</span>
          </h1>
          
          <p className="hero-description">
            Gourmet Delight offers an unforgettable culinary journey with seasonal ingredients.
          </p>
          
          <div className="hero-buttons">
<button className="glass-btn">VIEW MENU</button>
<button className="gold-embossed-btn">RESERVE NOW</button>
          </div>
          
          <div className="chef-signature">
            <Image src={signaturee} alt="Chef's Signature" />
            <div>
              <div>Executive Chef</div>
              <div>Jamika Patel</div>
            </div>
          </div>
        </div>
      </Container>
      
      <div className="hero-info">
        <Container>
          <div className="row">
            <div className="col-md-4 info-item">
              <FiClock className="info-icon" />
              <div>
                <div>OPENING HOURS</div>
                <div>Mon-Sun: 11AM - 11PM</div>
              </div>
            </div>
            <div className="col-md-4 info-item">
              <FiPhone className="info-icon" />
              <div>
                <div>RESERVATIONS</div>
                <div>+1 (555) 123-4567</div>
              </div>
            </div>
            <div className="col-md-4 info-item">
              <FiMapPin className="info-icon" />
              <div>
                <div>OUR LOCATION</div>
                <div>123 Gourmet Street, Foodville</div>
              </div>
            </div>
          </div>
        </Container>
      </div>
      
      <div className="scroll-down">
        <div>SCROLL DOWN</div>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default HeroSection;