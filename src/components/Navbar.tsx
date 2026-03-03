import { useState, useEffect } from 'react';
import './Navbar.css';

interface NavbarProps {
  scrolled: boolean;
  onNavigate: (id: string) => void;
}

const navItems = [
  { id: 'about', label: '关于' },
  { id: 'services', label: '服务' },
  { id: 'process', label: '流程' },
  { id: 'testimonials', label: '评价' },
  { id: 'contact', label: '联系' },
];

function Navbar({ scrolled, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div 
          className="navbar-logo"
          onClick={() => handleNavClick('hero')}
        >
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M20 4L36 12V28L20 36L4 28V12L20 4Z" stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="20" cy="20" r="6" fill="currentColor"/>
            </svg>
          </div>
          <span className="logo-text">灵析智能</span>
        </div>

        <div className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button 
            className="nav-cta"
            onClick={() => handleNavClick('contact')}
          >
            开始合作
          </button>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
