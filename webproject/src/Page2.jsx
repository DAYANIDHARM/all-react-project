import { useState } from 'react';
import { Container, Row, Col, Button } from "react-bootstrap";
import { FiAward, FiHeart, FiCoffee } from "react-icons/fi";
import dish1 from "./image/dish1.avif";
import dish2 from "./image/dish2.avif";
import dish3 from "./image/dish3.avif";

const SecondHero = () => {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setExpanded(false);
  };
  return (
    <section id="menu" className="second-section">
      <div className="circle circle-top"></div>
      <div className="circle circle-bottom"></div>

      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="pe-lg-5 mb-5 mb-lg-0">
            <h2 className="section-title">
              Where <span>Tradition</span> Meets <span>Innovation</span>
            </h2>

            <div className="divider-left"></div>

            <p className="section-text">
              At <strong>Gourmet Delight</strong>, we believe in crafting dishes
              that tell a story.
            </p>

            <div className="features">
              <div className="feature-item">
                <FiAward className="feature-icon" />
                <div>
                  <h5>Award-Winning Cuisine</h5>
                  <p>Recognized by Michelin Guide</p>
                </div>
              </div>

              <div className="feature-item">
                <FiHeart className="feature-icon" />
                <div>
                  <h5>Farm-to-Table Freshness</h5>
                  <p>Locally-sourced ingredients</p>
                </div>
              </div>

              <div className="feature-item">
                <FiCoffee className="feature-icon" />
                <div>
                  <h5>Handcrafted Perfection</h5>
                  <p>Every dish is prepared with passion</p>
                </div>
              </div>
            </div>

            <button className="icon-btn">
              EXPLORE OUR MENU
              <span className="arrow">→</span>
              <button className="gold-hover-btn" onClick={() => scrollTo('menu1')}>OUR SPECIALTIES</button>
            </button>
          </Col>

          <Col lg={6}>
            <div className="dish-images">
              <img src={dish1} alt="Signature Dish 1" className="dish-1" />
              <img src={dish2} alt="Signature Dish 2" className="dish-2" />
              <img src={dish3} alt="Signature Dish 3" className="dish-3" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SecondHero;
