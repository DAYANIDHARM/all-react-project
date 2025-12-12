import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "The quality of these shirts is unmatched. I've never worn anything so comfortable and stylish at the same time.",
      name: "Michael Johnson",
      role: "Fashion Blogger",
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 2,
      text: "As someone who wears suits daily, I can confidently say Gentleman's Attire offers the best value for money in premium menswear.",
      name: "David Wilson",
      role: "Corporate Lawyer",
      image: "https://randomuser.me/api/portraits/men/44.jpg"
    },
    {
      id: 3,
      text: "The customer service is exceptional, and the clothes fit perfectly. I'm a customer for life!",
      name: "Robert Chen",
      role: "Tech Entrepreneur",
      image: "https://randomuser.me/api/portraits/men/67.jpg"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000
  };

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonials-slider">
          <Slider {...settings}>
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <img src={testimonial.image} alt={testimonial.name} className="author-img" />
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;