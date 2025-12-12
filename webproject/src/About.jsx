import { Container, Image } from "react-bootstrap";
import chef from "./image/cheff.avif";
import signature from "./image/chef-signature.png";

const About = () => {
  return (
    <section id="about" className="about-section">
      <Container>
        <div className="text-center mb-5">
          <h1 className="section-title">Our Culinary Story</h1>
          <div className="divider"></div>
          <p className="section-subtitle">
            Born from a passion for food and community, Gourmet Delight was
            founded in 2010.
          </p>
        </div>

        <div className="about-content">
          <h2 className="text-center mb-4">Meet Our Culinary Artist</h2>

          <div className="row align-items-center mb-4">
            <div className="col-md-5 mb-4 mb-md-0">
              <div className="chef-image-container">
                <Image
                  src={chef}
                  alt="Chef Jamika Patel"
                  fluid
                  className="chef-image"
                />
                <div className="chef-badge">★ Michelin Chef</div>
              </div>
            </div>

            <div className="col-md-7">
              <blockquote className="chef-quote">
                <p>
                  "Cooking is my art, the kitchen my canvas, and every dish a
                  masterpiece."
                </p>
                <footer className="chef-name">
                  <span>✻</span>
                  <strong>Chef Jamika Patel</strong>
                </footer>
              </blockquote>
            </div>
          </div>

          <div className="chef-story">
            <h3>The Chef's Journey</h3>
            <p>
              With over 15 years of culinary excellence,{" "}
              <strong>Chef Jamika Patel</strong> brings world-class expertise.
            </p>
          </div>
        </div>

        <div className="text-center signature">
          <div className="signature-line"></div>
          <p className="signature-name">Jamika Patel</p>
          <p className="signature-title">Executive Chef & Founder</p>
        </div>
      </Container>
    </section>
  );
};

export default About;
