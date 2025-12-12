import { Container, Row, Col, Button, Carousel } from 'react-bootstrap';
import { FiStar, FiCalendar, FiMessageSquare } from 'react-icons/fi';
import restaurantInterior from './image/hero-image.avif';
import dishGallery1 from './image/dishGallery1.avif';
import dishGallery2 from './image/dishGallery2.avif';
import dishGallery3 from './image/dishGallery3.avif';
import guest1 from './image/Guest1.avif';
import guest2 from './image/Guest2.avif';

const ThirdHero = () => {
  return (
    <section id='gallery' className="third-section">
      <div className="circle-right"></div>

      <Container>
        <Row className="justify-content-center mb-5">
          <Col lg={8} className="text-center">
            <h2 className="section-title">
              An <span>Unforgettable</span> Dining Experience
            </h2>
            <div className="divider"></div>
            <p className="section-text">
              From the moment you step in, Gourmet Delight offers a symphony of flavors.
            </p>
          </Col>
        </Row>

        <Row className="align-items-center mb-5">
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="restaurant-image">
              <div className="image-overlay">
                <h4>Our Elegant Dining Room</h4>
                <p>Designed for intimate gatherings</p>
              </div>
            </div>
          </Col>
          <Col lg={6}>
            <div className="ps-lg-5">
              <h3 className="mb-4">The Gourmet Delight Atmosphere</h3>
              <p className="mb-4">
                Our carefully curated space blends modern elegance with warm hospitality.
              </p>
              <ul className="features-list">
                <li>
                  <FiStar className="feature-icon" />
                  <div>
                    <h5>Michelin-Star Inspired</h5>
                    <p>Refined service meets relaxed elegance</p>
                  </div>
                </li>
                <li>
                  <FiMessageSquare className="feature-icon" />
                  <div>
                    <h5>Sommelier Service</h5>
                    <p>Perfect wine pairings for every dish</p>
                  </div>
                </li>
                <li>
                  <FiCalendar className="feature-icon" />
                  <div>
                    <h5>Private Dining</h5>
                    <p>Custom menus for special occasions</p>
                  </div>
                </li>
              </ul>
            </div>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col lg={8} className="mx-auto">
            <h3 className="text-center mb-5">What Our Guests Say</h3>
            <Carousel indicators={false} interval={5000}>
              <Carousel.Item>
                <div className="testimonial">
                  <div className="guest-image guest-1"></div>
                  <blockquote>
                    "The tasting menu was extraordinary - each dish told a story."
                  </blockquote>
                  <div>
                    <strong>Michael & Sarah</strong>
                    <div>Regular Guests Since 2018</div>
                  </div>
                </div>
              </Carousel.Item>
              <Carousel.Item>
                <div className="testimonial">
                  <div className="guest-image guest-2"></div>
                  <blockquote>
                    "Chef Patel's fusion of global flavors is revolutionary."
                  </blockquote>
                  <div>
                    <strong>David Chen</strong>
                    <div>Food Critic, Epicure Magazine</div>
                  </div>
                </div>
              </Carousel.Item>
            </Carousel>
          </Col>
        </Row>

        <Row className="mb-4 g-4">
          <Col md={4}>
            <div className="gallery-item gallery-item-1">
              <div className="gallery-overlay">
                <h5>Truffle Risotto</h5>
              </div>
            </div>
          </Col>
          <Col md={4}>
            <div className="gallery-item gallery-item-2">
              <div className="gallery-overlay">
                <h5>Seafood Platter</h5>
              </div>
            </div>
          </Col>
          <Col md={4}>
            <div className="gallery-item gallery-item-3">
              <div className="gallery-overlay">
                <h5>Chocolate Soufflé</h5>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col lg={8} className="text-center">
            <h3 className="mb-4">Ready for Your Culinary Journey?</h3>
            <p className="mb-5">
              Book your table today and experience Gourmet Delight's award-winning cuisine.
            </p>
            <Button className="reserve-btn">RESERVE NOW</Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ThirdHero;