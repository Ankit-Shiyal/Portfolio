import Icon from './Icon';
import { NAV_LINKS } from '../data/navigation';

const SERVICES = [
  'Frontend Development',
  'Backend Development',
  'Responsive Web Design',
  'Web Application Development',
];

export default function Footer({ activeSection = 'home', onNavigate }) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (onNavigate) onNavigate('home');
  };

  return (
    <footer className="footer">
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-col">
            <a
              href="#home"
              className="footer-logo gradient-text"
              aria-label="Ankit Shiyal - Home"
              onClick={() => onNavigate && onNavigate('home')}
            >
              {'<AS />'}
            </a>
            <h3 className="footer-name">Ankit Shiyal</h3>
            <p className="footer-desc">
              Full Stack Web Developer passionate about building responsive and
              user-friendly web applications.
            </p>
            <div className="footer-social">
              <a
                href="https://github.com/Ankit-Shiyal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Icon name="github" className="icon-sm" />
              </a>
              <a
                href="https://linkedin.com/in/ankit-shiyal-740734307"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" className="icon-sm" />
              </a>
              <a href="mailto:ankitshiyal2005@gmail.com" aria-label="Email">
                <Icon name="mail" className="icon-sm" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`footer-link${
                      activeSection === link.id ? ' active' : ''
                    }`}
                    onClick={() => onNavigate && onNavigate(link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">What I Do</h4>
            <ul className="footer-list">
              {SERVICES.map((service) => (
                <li key={service}>
                  <span className="footer-label">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-info">
              <li>
                <Icon name="map-pin" className="icon-sm" />
                <span>Bhavnagar, Gujarat, India</span>
              </li>
              <li>
                <Icon name="mail" className="icon-sm" />
                <a href="mailto:ankitshiyal2005@gmail.com">
                  ankitshiyal2005@gmail.com
                </a>
              </li>
            </ul>
            <a
              href="#contact"
              className="footer-contact-btn"
              onClick={() => onNavigate && onNavigate('contact')}
            >
              Contact Me
              <Icon name="arrow-right" className="icon-xs" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {year} Ankit Shiyal. All rights reserved.
          </p>
          <button type="button" className="footer-top-btn" onClick={scrollToTop}>
            Back to Top
            <Icon name="arrow-up" className="icon-xs" />
          </button>
        </div>
      </div>
    </footer>
  );
}
