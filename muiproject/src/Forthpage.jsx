import React from 'react';
import { FiCheckCircle, FiTruck, FiShield, FiAward } from 'react-icons/fi';

const PremiumQuality = () => {
  const features = [
    {
      id: 1,
      icon: <FiCheckCircle />,
      title: 'Premium Quality',
      text: 'Only the finest materials and craftsmanship'
    },
    {
      id: 2,
      icon: <FiTruck />,
      title: 'Free Shipping',
      text: 'On all orders over $100'
    },
    {
      id: 3,
      icon: <FiShield />,
      title: '2-Year Warranty',
      text: 'Guaranteed durability and satisfaction'
    },
    {
      id: 4,
      icon: <FiAward />,
      title: 'Sustainable',
      text: 'Ethically sourced and environmentally friendly'
    }
  ];

  return (
    <section className="premium-quality">
      <div className="container">
        <div className="quality-content">
          <h2 className="quality-title">Uncompromising Quality</h2>
          <p className="quality-text">
            We believe in creating clothing that stands the test of time. Each piece is carefully crafted with attention to detail and made from the highest quality materials.
          </p>
          <div className="quality-features">
            {features.map(feature => (
              <div key={feature.id} className="feature-item">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumQuality;