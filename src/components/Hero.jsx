const Hero = () => {
  return (
    <section id="home" className="hero section-full">
      <img 
        src="/images/hero_resort_1776589614054.png" 
        alt="Cinematic Resort Overview" 
        className="hero-bg" 
      />
      
      {/* Luxury dynamic gradient overlay */}
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <div className="hero-top-tag reveal-up">1200 Paradise Road • Private Valley</div>
        
        <h1 className="hero-title heading-jumbo reveal-up" style={{ transitionDelay: '0.2s' }}>
          Where Timeless Luxury Meets<br/>
          <span className="text-gold" style={{ fontStyle: 'italic', fontWeight: '400' }}>Exceptional</span> Living
        </h1>
        
        <p className="hero-description reveal-up" style={{ transitionDelay: '0.4s' }}>
          Discover a breathtaking sanctuary where private grand villas, cozy nature cottages, and Michelin-star fine dining harmonize into one unforgettable experience.
        </p>
        
        <div className="hero-actions reveal-up" style={{ transitionDelay: '0.6s' }}>
          <a href="#villas" className="btn btn-primary btn-glow">Explore Stay</a>
          <a href="#restaurant" className="btn btn-outline btn-glow-outline">Reserve Dining</a>
        </div>
      </div>
      
      <a href="#about" className="scroll-indicator reveal-up" style={{ transitionDelay: '1s' }}>
        
        {/* <div className="scroll-line"></div> */}
      </a>
    </section>
  );
};

export default Hero;
