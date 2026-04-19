import { Sparkles, Compass, Wind, Users, Heart, Star, Coffee, Utensils } from 'lucide-react';

const experiences = [
  {
    title: "Private Villa Stay",
    description: "Ultimate seclusion with bespoke butler service and private infinity pools.",
    icon: Star,
    image: "/images/villa_exterior_pool_1776590791334.png"
  },
  {
    title: "Cozy Cottage Escape",
    description: "Charming nature-connected retreats nestled deep within the heritage forest.",
    icon: Compass,
    image: "/images/cottage_nature_1776589642686.png"
  },
  {
    title: "Fine Dining",
    description: "A gastronomic journey curated by Michelin-starred chefs in an intimate setting.",
    icon: Utensils,
    image: "/images/restaurant_fine_dining_1776589659092.png"
  },
  {
    title: "Nature Views",
    description: "Wake up to breathtaking panoramic vistas of the Private Valley every morning.",
    icon: Wind,
    image: "/images/hero_resort_1776589614054.png"
  },
  {
    title: "Family Getaway",
    description: "Spacious accommodations and curated activities for an unforgettable family bond.",
    icon: Users,
    image: "/images/exp_family_getaway_1776591419350.png"
  },
  {
    title: "Couple Retreat",
    description: "Romantic candlelit moments and private experiences designed for two.",
    icon: Heart,
    image: "/images/exp_couple_retreat_1776591433010.png"
  },
  {
    title: "Celebration Events",
    description: "Host your most precious milestones in our sophisticated estate gardens.",
    icon: Sparkles,
    image: "/images/exp_celebration_1776591447481.png"
  },
  {
    title: "Outdoor Bonfire",
    description: "Evening relaxation under the stars with warm fires and artisanal cocktails.",
    icon: Coffee,
    image: "/images/exp_bonfire_night_1776591462044.png"
  }
];

const Experiences = () => {
  return (
    <section id="experiences" className="section bg-ivory">
      <div className="container">
        <div className="section-header reveal-up">
          <span className="text-overline text-gold">The Collection</span>
          <h2 className="heading-1">Signature Experiences</h2>
          <p className="text-body" style={{ maxWidth: '750px', margin: '0 auto' }}>
            From silent forest mornings to vibrant starlit celebrations, Villa Kashyap offers a curated portfolio of moments designed to be etched into your memory forever.
          </p>
        </div>

        <div className="experiences-grid">
          {experiences.map((exp, index) => (
            <div 
              key={exp.title} 
              className="experience-card reveal-up" 
              style={{ transitionDelay: `${(index % 4) * 0.15}s` }}
            >
              <div className="experience-image-wrap">
                <img src={exp.image} alt={exp.title} className="experience-image" />
                <div className="experience-overlay-gradient"></div>
                <div className="experience-badge">
                  <exp.icon size={18} className="text-white" />
                </div>
              </div>
              <div className="experience-content-minimal">
                <h3 className="experience-card-title heading-3">{exp.title}</h3>
                <p className="experience-card-desc">{exp.description}</p>
                <div className="experience-card-link text-overline">Discover <Sparkles size={12} /></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
