import { useEffect, useState } from 'react';
import Icon from './Icon';
import { NAV_LINKS } from '../data/navigation';

export default function Header({ activeSection = 'home', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setOpen(false);
    if (onNavigate) onNavigate(id);
  };

  const desktopLinkClass = (id) =>
    `nav-link-custom${activeSection === id ? ' active' : ''}`;
  const mobileLinkClass = (id) =>
    `nav-link-mobile${activeSection === id ? ' active' : ''}`;

  return (
    <header>
      <nav
        id="site-nav"
        className={`navbar-portfolio${scrolled ? ' scrolled' : ''}${
          open ? ' open' : ''
        }`}
        aria-label="Main navigation"
      >
        <div className="site-container">
          <div className="navbar-inner">
            <a
              href="#home"
              className="nav-logo gradient-text"
              onClick={() => handleLinkClick('home')}
            >
              {'<AS />'}
            </a>

            <div className="nav-desktop">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={desktopLinkClass(link.id)}
                  aria-current={activeSection === link.id ? 'page' : undefined}
                  onClick={() => handleLinkClick(link.id)}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              className="nav-toggle"
              id="nav-toggle"
              aria-label="Toggle menu"
              aria-expanded={String(open)}
              aria-controls="nav-mobile"
              onClick={() => setOpen((prev) => !prev)}
            >
              <Icon name="menu" className="icon-sm icon-menu" />
              <Icon name="x" className="icon-sm icon-close" />
            </button>
          </div>
        </div>

        <div className="nav-mobile" id="nav-mobile">
          <div className="nav-mobile-inner">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={mobileLinkClass(link.id)}
                aria-current={activeSection === link.id ? 'page' : undefined}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
