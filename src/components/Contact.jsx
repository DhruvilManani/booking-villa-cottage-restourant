import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section bg-ivory">
      <div className="container">
        <div className="contact-editorial">
          
          <div className="contact-info-col reveal-up">
            <div className="section-label">
              <span className="text-overline text-gold">Concierge & Bookings</span>
            </div>
            <h2 className="heading-1 contact-main-title">Establish a <br/>Connection</h2>
            <p className="text-body contact-main-desc">
              Whether you are planning a grand villa stay, a cozy romantic cottage escape, or a private dining event, our estate concierge is ready to assist you in every detail.
            </p>
            
            <div className="contact-ledger">
              <div className="ledger-item">
                <div className="ledger-icon-box"><Phone size={18} className="text-gold" /></div>
                <div className="ledger-content">
                  <span className="text-overline">Speak With Us</span>
                  <p className="ledger-value">+1 (800) 123-4567</p>
                </div>
              </div>
              
              <div className="ledger-item">
                <div className="ledger-icon-box"><Mail size={18} className="text-gold" /></div>
                <div className="ledger-content">
                  <span className="text-overline">Email Inquiry</span>
                  <p className="ledger-value">reserve@villakashyap.com</p>
                </div>
              </div>
              
              <div className="ledger-item">
                <div className="ledger-icon-box"><MapPin size={18} className="text-gold" /></div>
                <div className="ledger-content">
                  <span className="text-overline">Our Location</span>
                  <p className="ledger-value">1200 Paradise Road, Private Valley, CA 90210</p>
                </div>
              </div>
            </div>

            <div className="contact-social-cta" style={{ marginTop: '5rem' }}>
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <MessageCircle size={18} /> Chat via WhatsApp
              </a>
            </div>
          </div>
          
          <div className="contact-form-col reveal-up" style={{ transitionDelay: '0.2s' }}>
            <div className="premium-form-card">
              <div className="form-card-header">
                <h3 className="heading-3">Private Inquiry</h3>
                <p className="text-overline" style={{ marginTop: '0.5rem', opacity: 0.6 }}>Bespoke Request</p>
              </div>
              
              <form className="luxury-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-row">
                  <div className="form-field">
                    <label>Your Full Name</label>
                    <input type="text" placeholder="John Sterling" required />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-field">
                    <label>Email Address</label>
                    <input type="email" placeholder="john@sterling-exec.com" required />
                  </div>
                </div>

                <div className="form-row-split">
                  <div className="form-field">
                    <label>Preferred Stay</label>
                    <select required defaultValue="">
                      <option value="" disabled>Select Choice</option>
                      <option value="villa">The Grand Villa</option>
                      <option value="cottage">Heritage Cottage</option>
                      <option value="dining">Private Dining</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Guests</label>
                    <select required defaultValue="2">
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6+">Parties of 6+</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label>Additional Notes</label>
                    <textarea placeholder="Tell us about your special occasion..." rows="4"></textarea>
                  </div>
                </div>

                <div className="form-row" style={{ marginTop: '1.5rem' }}>
                  <button type="submit" className="btn btn-primary btn-glow-submit">
                    Send Bespoke Inquiry <Send size={14} style={{ marginLeft: '10px' }} />
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
