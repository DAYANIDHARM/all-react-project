import React from 'react';

const Newsletter = () => {
  return (
    <section className="newsletter">
      <div className="container">
        <h2 className="newsletter-title">Join Our Newsletter</h2>
        <p className="newsletter-text">
          Subscribe to receive updates, access to exclusive deals, and style tips from our experts.
        </p>
        <form className="newsletter-form">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="newsletter-input" 
            required 
          />
          <button type="submit" className="newsletter-btn">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;