const Gallery = () => {
  const images = [
    { src: "/images/hero_resort_1776589614054.png", alt: "Property Overview", category: "Aerial", size: "large" },
    { src: "/images/villa_exterior_pool_1776590791334.png", alt: "Private Infinity Pool", category: "Villa", size: "tall" },
    { src: "/images/gallery_night_exterior_1776591575982.png", alt: "Twilight Illumination", category: "Night", size: "wide" },
    { src: "/images/gallery_food_1776590130562.png", alt: "Culinary Art", category: "Dining", size: "small" },
    { src: "/images/cottage_nature_1776589642686.png", alt: "Forest Canopy Stay", category: "Cottage", size: "small" },
    { src: "/images/gallery_morning_mist_1776591593648.png", alt: "Valley Mist", category: "Views", size: "tall" },
    { src: "/images/resort_wellness_1776589672772.png", alt: "Wellness Sanctuary", category: "Spa", size: "wide" },
    { src: "/images/restaurant_fine_dining_1776589659092.png", alt: "L’Orchid Noir", category: "Dining", size: "small" },
    { src: "/images/cottage_riverside_1776590917453.png", alt: "River Connection", category: "Cottage", size: "small" },
    { src: "/images/villa_interior_1776589627425.png", alt: "Grand Suit Interior", category: "Villa", size: "wide" },
  ];

  return (
    <section id="gallery" className="section bg-beige">
      <div className="container" style={{ maxWidth: '1600px' }}>
        <div className="gallery-header reveal-up">
          <div className="header-label text-overline text-gold">The Visual Story</div>
          <h2 className="heading-1 gallery-title">Framing Perfection</h2>
          <p className="text-body gallery-subtitle">
            A curated visual journey through our estate. From the soft morning mist over the valley to the warm glow of the estate at night.
          </p>
        </div>

        <div className="gallery-masonry-luxury reveal-up">
          {images.map((img, index) => (
            <div 
              key={img.alt + index} 
              className={`gallery-item-luxury ${img.size}`}
              style={{ transitionDelay: `${(index % 4) * 0.1}s` }}
            >
              <div className="gallery-card-overflow">
                <img src={img.src} alt={img.alt} className="gallery-img-luxury" />
                <div className="gallery-item-overlay">
                  <div className="gallery-item-info">
                    <span className="text-overline item-category">{img.category}</span>
                    <h4 className="item-title">{img.alt}</h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
