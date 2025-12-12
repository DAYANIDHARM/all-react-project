import React from 'react';

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Elevate Your Style with Premium Menswear</h1>
          <p className="hero-subtitle">Discover timeless pieces crafted for the modern gentleman</p>
          <div className="hero-buttons">
            <a href="/shop" className="btn btn-primary">Shop New Arrivals</a>
            <a href="/collections" className="btn btn-outline">Explore Collections</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;