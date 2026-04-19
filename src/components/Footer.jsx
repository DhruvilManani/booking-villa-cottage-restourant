import { Camera, Globe, Link, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-luxury">
      <div className="container">
        <div className="footer-upper">
          <div className="footer-brand-col reveal-up">
            <h2 className="footer-logo">VILLA KASHYAP</h2>
            <p className="footer-brand-desc">
              Where timeless luxury meets private grand villas, cozy cottages, and exceptional michelin-star dining. A sanctuary for the global elite.
            </p>
            <div className="footer-social-wrap">
              <a href="#instagram" className="social-circle-link"><Camera size={18} /></a>
              <a href="#facebook" className="social-circle-link"><Globe size={18} /></a>
              <a href="#twitter" className="social-circle-link"><Link size={18} /></a>
            </div>
          </div>

          <div className="footer-nav-col reveal-up" style={{ transitionDelay: '0.1s' }}>
            <h4 className="footer-heading text-overline">Explore The Estate</h4>
            <div className="footer-link-grid">
              <a href="#home" className="footer-nav-link">Private Home</a>
              <a href="#villas" className="footer-nav-link">Grand Villas</a>
              <a href="#cottages" className="footer-nav-link">Nature Cottages</a>
              <a href="#restaurant" className="footer-nav-link">L’Orchid Noir Dining</a>
              <a href="#experiences" className="footer-nav-link">Experiences</a>
              <a href="#gallery" className="footer-nav-link">Visual Stories</a>
              <a href="#about" className="footer-nav-link">The Philosophy</a>
              <a href="#contact" className="footer-nav-link">Secure Booking</a>
            </div>
          </div>

          <div className="footer-contact-col reveal-up" style={{ transitionDelay: '0.2s' }}>
            <h4 className="footer-heading text-overline">Connect With Us</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <MapPin size={16} className="text-gold" />
                <span>1200 Paradise Road, Private Valley, CA 90210</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={16} className="text-gold" />
                <span>+1 (800) 123-4567</span>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} className="text-gold" />
                <span>reserve@villakashyap.com</span>
              </div>
            </div>
            
            <div className="footer-newsletter-wrap">
              <p className="newsletter-text">Join our private circle for estate updates.</p>
              <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your Private Email" required />
                <button type="submit">Join</button>
              </form>
            </div>
          </div>
        </div>

        <div className="footer-lower">
          <div className="footer-copyright">
            <p>&copy; 2026 Villa Kashyap Estate. All rights reserved.</p>
          </div>
          <div className="footer-legal-links">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#cookies">Cookies</a>
          </div>
          <div className="footer-back-to-top">
            <a href="#home" className="text-overline">Back To Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
