import { ArrowRight, Users, Sparkles } from 'lucide-react';

const cottagesData = [
  {
    name: "The Canopy Cottage",
    subtitle: "Immersive Forest Retreat",
    description: "Nestled deep within our heritage forest, this romantic cottage provides an immersive nature experience. Wake up to the gentle sounds of the woods, enjoying natural stone walls and an outdoor shower enveloped by lush greenery.",
    guests: "2 Guests",
    amenities: ["Heated Plunge Pool", "Outdoor Stone Shower", "Wood-burning Fireplace", "Private Forest Deck"],
    price: "From $1,200 / night",
    image: "/images/cottage_nature_1776589642686.png"
  },
  {
    name: "The Riverside Cottage",
    subtitle: "Waterside Serenity",
    description: "Set along the serene estate river, this cottage invites peace and reflection. Featuring warm rich wood textures and floor-to-ceiling glass windows that completely blur the lines between the elegant interior and the flowing waters outside.",
    guests: "2 Guests",
    amenities: ["Private River Deck", "Freestanding Soaking Tub", "Morning Canoe Access", "Artisanal Coffee Bar"],
    price: "From $1,400 / night",
    image: "/images/cottage_riverside_1776590917453.png"
  }
];

const Cottages = () => {
  return (
    <section id="cottages" className="section bg-beige">
      <div className="container" style={{ maxWidth: '1600px' }}>
        
        <div className="section-header reveal-up" style={{ marginBottom: '6rem' }}>
          <span className="text-overline text-brown">Intimate Hideaways</span>
          <h2 className="heading-1" style={{ color: 'var(--color-brown)' }}>Nature Cottages</h2>
          <p className="text-body" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-main)' }}>
            Experience the ultimate cozy comfort. Our cottages are designed with warm tones and natural materials to seamlessly connect you with the surrounding landscape.
          </p>
        </div>

        <div className="cottages-list">
          {cottagesData.map((cottage, index) => {
            const isReverse = index % 2 !== 0;
            return (
              <div key={cottage.name} className={`cottage-editorial ${isReverse ? 'reverse' : ''}`}>
                <div className="cottage-image-col reveal-scale">
                  <div className="cottage-image-wrap">
                    <img src={cottage.image} alt={cottage.name} className="cottage-image" />
                  </div>
                </div>
                
                <div className="cottage-content-col reveal-up" style={{ transitionDelay: '0.2s' }}>
                  <span className="cottage-subtitle text-overline text-gold">{cottage.subtitle}</span>
                  <h3 className="cottage-title heading-2">{cottage.name}</h3>
                  <p className="cottage-description text-body">{cottage.description}</p>
                  
                  <div className="cottage-meta">
                    <div className="meta-item">
                      <Users size={18} className="meta-icon" />
                      <span className="text-overline">{cottage.guests}</span>
                    </div>
                  </div>

                  <div className="cottage-amenities">
                    {cottage.amenities.map(amenity => (
                      <div key={amenity} className="amenity-item">
                        <Sparkles size={14} className="text-gold" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="cottage-footer">
                    <div className="cottage-price">
                      <span className="price-value">{cottage.price}</span>
                      <span className="price-label text-overline">Excl. Taxes</span>
                    </div>
                    <a href="#contact" className="btn btn-outline-dark villa-link">
                      Explore Cottage <ArrowRight size={16} style={{ marginLeft: '8px' }} />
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

export default Cottages;
