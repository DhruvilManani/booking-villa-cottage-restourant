import { Shield, Map, Sparkles, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section bg-ivory overflow-hidden">
      <div className="container">
        <div className="about-editorial">
          
          <div className="about-visual-canvas reveal-scale">
            <div className="editorial-main-frame">
              <img src="/images/resort_wellness_1776589672772.png" alt="Estate Wellness Sanctuary" className="editorial-img" />
              <div className="editorial-floating-label">Refined Comfort</div>
            </div>
            <div className="editorial-sub-frame reveal-up" style={{ transitionDelay: '0.4s' }}>
              <img src="/images/hero_resort_1776589614054.png" alt="Property Sunset View" className="editorial-img" />
            </div>
            <div className="brand-stamp">
              <span className="stamp-year">EST 2026</span>
              <div className="stamp-divider"></div>
              <span className="stamp-text">VILLA KASHYAP</span>
            </div>
          </div>

          <div className="about-narrative-col reveal-up" style={{ transitionDelay: '0.2s' }}>
            <div className="narrative-intro">
              <span className="text-overline text-gold">A Legacy in the Making</span>
              <h2 className="heading-1 narrative-title">Where Nature and <br/>Luxury Breathe as One</h2>
            </div>
            
            <div className="narrative-body">
              <p className="text-body narrative-para">
                Villa Kashyap was conceived as a silent dialogue between high architectural intent and the raw, untamed spirit of the Private Valley. Here, we believe that true hospitality isn't just about the service—it's about the feeling of coming home to a place you've never been.
              </p>
              <p className="text-body narrative-para">
                Our estate harmonizes private grand villas, scenic nature cottages, and michelin-star fine dining into a single, cohesive narrative of tranquility. From the hand-carved stone walls to the intuitive, anticipatory care of our team, every detail is a promise of an unforgettable journey into the heart of comfort.
              </p>
            </div>

            <div className="narrative-pillars-grid">
              <div className="narrative-pillar">
                <div className="pillar-icon-box"><Shield size={20} className="text-gold" /></div>
                <div className="pillar-info">
                  <h4 className="text-overline">Absolute Seclusion</h4>
                  <p className="pillar-desc">Private sanctuaries designed for total peace.</p>
                </div>
              </div>
              <div className="narrative-pillar">
                <div className="pillar-icon-box"><Map size={20} className="text-gold" /></div>
                <div className="pillar-info">
                  <h4 className="text-overline">Deep Connection</h4>
                  <p className="pillar-desc">Explore 40 acres of heritage valley trails.</p>
                </div>
              </div>
              <div className="narrative-pillar">
                <div className="pillar-icon-box"><Sparkles size={20} className="text-gold" /></div>
                <div className="pillar-info">
                  <h4 className="text-overline">Artisanal Living</h4>
                  <p className="pillar-desc">Crafted interiors and organic estate dining.</p>
                </div>
              </div>
              <div className="narrative-pillar">
                <div className="pillar-icon-box"><Heart size={20} className="text-gold" /></div>
                <div className="pillar-info">
                  <h4 className="text-overline">Soulful Service</h4>
                  <p className="pillar-desc">Intuitive care that anticipates your needs.</p>
                </div>
              </div>
            </div>

            <div className="about-cta-signature">
              <div className="signature-wrap">
                <span className="signature-name">Kashyap Villa Estate</span>
                <span className="signature-title text-overline">Heritage Sanctuary</span>
              </div>
              <a href="#gallery" className="btn btn-outline-dark">Explore The Visual Story</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
