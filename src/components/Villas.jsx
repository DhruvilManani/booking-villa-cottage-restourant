import { ArrowRight, Users, Sparkles } from 'lucide-react';

const villasData = [
  {
    name: "The Royal Pavilion",
    subtitle: "Ultimate Grandeur & Privacy",
    description: "An architectural masterpiece offering unparalleled privacy. The Royal Pavilion features a bespoke sunken lounge, private butler service, and exquisite panoramic valley views from a massive wrap-around deck.",
    guests: "Up to 6 Guests",
    amenities: ["Private Infinity Pool", "Dedicated Butler", "Home Cinema", "Private Spa Room"],
    price: "From $3,500 / night",
    image: "/images/villa_exterior_pool_1776590791334.png"
  },
  {
    name: "Serenity Villa",
    subtitle: "Harmonious Retreat",
    description: "Designed for intimate escapes, this villa seamlessly blends indoor living with the lush exterior. Floor-to-ceiling glass doors open to a stunning heated plunge pool secluded entirely by the native forest canopy.",
    guests: "2 - 4 Guests",
    amenities: ["Heated Plunge Pool", "Outdoor Rain Showers", "Curated Wine Cellar", "Direct Forest Access"],
    price: "From $1,800 / night",
    image: "/images/villa_interior_1776589627425.png"
  }
];

const Villas = () => {
  return (
    <section id="villas" className="section bg-ivory">
      <div className="container" style={{ maxWidth: '1600px' }}>
        
        <div className="section-header reveal-up" style={{ marginBottom: '6rem' }}>
          <span className="text-overline text-gold">Exclusive Sanctuaries</span>
          <h2 className="heading-1">The Villas Collection</h2>
          <p className="text-body" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Elevate your stay in our meticulously crafted villas. Each residence is a private enclave designed to offer the absolute pinnacle of luxury and bespoke service.
          </p>
        </div>

        <div className="villas-list">
          {villasData.map((villa, index) => {
            const isReverse = index % 2 !== 0;
            return (
              <div key={villa.name} className={`villa-editorial ${isReverse ? 'reverse' : ''}`}>
                <div className="villa-image-col reveal-scale">
                  <div className="villa-image-wrap">
                    <img src={villa.image} alt={villa.name} className="villa-image" />
                  </div>
                </div>
                
                <div className="villa-content-col reveal-up" style={{ transitionDelay: '0.2s' }}>
                  <span className="villa-subtitle text-overline text-gold">{villa.subtitle}</span>
                  <h3 className="villa-title heading-2">{villa.name}</h3>
                  <p className="villa-description text-body">{villa.description}</p>
                  
                  <div className="villa-meta">
                    <div className="meta-item">
                      <Users size={18} className="meta-icon" />
                      <span className="text-overline">{villa.guests}</span>
                    </div>
                  </div>

                  <div className="villa-amenities">
                    {villa.amenities.map(amenity => (
                      <div key={amenity} className="amenity-item">
                        <Sparkles size={14} className="text-gold" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="villa-footer">
                    <div className="villa-price">
                      <span className="price-value">{villa.price}</span>
                      <span className="price-label text-overline">Excl. Taxes</span>
                    </div>
                    <a href="#contact" className="btn btn-outline-dark villa-link">
                      Book Now <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Villas;
