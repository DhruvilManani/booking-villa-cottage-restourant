import { useEffect, useState, useCallback } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = document.querySelectorAll('section, footer');
    sections.forEach((section) => {
      if (section.id) {
        observer.observe(section);
      }
    });

    return () => observer.disconnect();
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
    if (!isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const handleNavClick = (e, linkId) => {
    e.preventDefault();
    const element = document.getElementById(linkId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      if (isMenuOpen) toggleMenu();
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Villas', id: 'villas' },
    { name: 'Cottages', id: 'cottages' },
    { name: 'Restaurant', id: 'restaurant' },
    { name: 'Experiences', id: 'experiences' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="navbar-logo" onClick={(e) => handleNavClick(e, 'home')}>VILLA KASHYAP</a>
        
        <div className="navbar-links">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={`#${link.id}`} 
              className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, link.id)}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="navbar-actions">
          <a href="#contact" className="btn navbar-btn" onClick={(e) => handleNavClick(e, 'contact')}>Book Now</a>
          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
            <Menu size={28} />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <button className="close-menu" onClick={toggleMenu}>
          <X size={36} />
        </button>
        <div className="mobile-menu-links">
          {navLinks.map((link, index) => (
            <a 
              key={link.name} 
              href={`#${link.id}`} 
              className={`mobile-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, link.id)}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary mobile-book-btn" onClick={(e) => handleNavClick(e, 'contact')}>Reserve Your Stay</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
