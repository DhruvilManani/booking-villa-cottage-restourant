const BookingCTA = () => {
  return (
    <section id="booking-cta" className="booking-cta-section">
      <div className="booking-cta-bg-container">
        <img 
          src="/images/gallery_night_exterior_1776591575982.png" 
          alt="Luxury Resort Night View" 
          className="booking-cta-bg-image" 
        />
        <div className="booking-cta-overlay"></div>
      </div>
      
      <div className="container">
        <div className="booking-cta-content reveal-up">
          <span className="text-overline text-gold" style={{ letterSpacing: '0.4em' }}>Your Journey Begins Here</span>
          <h2 className="heading-1 booking-cta-title">Plan Your Perfect Escape</h2>
          <p className="text-body booking-cta-desc">
            Whether you seek the absolute privacy of our grand villas or the cozy charm of a forest cottage, your sanctuary is waiting. Experience the ultimate in bespoke luxury and natural harmony.
          </p>
          
          <div className="booking-cta-actions">
            <a href="#contact" className="btn btn-primary btn-glow">Book Your Stay</a>
            <a href="#restaurant" className="btn btn-outline btn-glow-outline">Reserve Dining</a>
            <a href="#about" className="btn btn-outline btn-glow-outline contact-toggle">Inquire Now</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;
