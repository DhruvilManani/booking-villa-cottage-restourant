const Restaurant = () => {
  return (
    <section id="restaurant" className="restaurant">
      <div className="container">
        <div className="rest-editorial-grid">
          
          <div className="rest-text-col reveal-up">
            <span className="text-overline text-gold" style={{ marginBottom: '1.5rem', display: 'block' }}>Haute Cuisine</span>
            <h2 className="heading-1 rest-title" style={{ color: 'var(--color-white)', marginBottom: '1.5rem' }}>L'Orchid Noir</h2>
            <p className="text-body rest-description" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '3rem', maxWidth: '500px' }}>
              Immerse yourself in a gastronomic journey at our signature restaurant. Combining locally sourced, organic ingredients with avant-garde culinary techniques, our Michelin-starred chefs create transformative tasting menus paired perfectly with an award-winning vintage wine collection.
            </p>
            
            <div className="rest-details-grid">
              <div className="rest-detail-col">
                <span className="text-overline text-gold">Atmosphere</span>
                <p>Romantic & Intimate</p>
              </div>
              <div className="rest-detail-col">
                <span className="text-overline text-gold">Dress Code</span>
                <p>Smart Elegant</p>
              </div>
              <div className="rest-detail-col">
                <span className="text-overline text-gold">Hours</span>
                <p>6:00 PM - 11:00 PM</p>
              </div>
            </div>

            {/* Centered Booking Block with Line */}
            <div className="rest-booking-action-block reveal-up">
              <div className="rest-separator">
                <div className="rest-separator-line"></div>
              </div>
              
              <div className="rest-action-centered">
                <a href="#contact" className="btn btn-primary btn-glow">Reserve A Table</a>
                
                <div className="rest-image-small-centered reveal-scale" style={{ transitionDelay: '0.4s' }}>
                  <img src="/images/gallery_food_1776590130562.png" alt="Gourmet Dish" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="rest-image-large reveal-scale" style={{ transitionDelay: '0.2s' }}>
            <img 
              src="/images/restaurant_fine_dining_1776589659092.png" 
              alt="Fine Dining Restaurant Interior" 
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Restaurant;
