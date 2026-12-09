import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import { NAV_LINKS } from './data/navigation';

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const hashId = window.location.hash.replace(/^#/, '');
    const pathId = window.location.pathname.replace(/^\/+|\/+$/g, '');
    const targetId = SECTION_IDS.includes(hashId)
      ? hashId
      : SECTION_IDS.includes(pathId)
        ? pathId
        : '';

    if (targetId && targetId !== 'home') {
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        setActiveSection(targetId);
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      ticking = false;
      const offset = 140;
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (reachedBottom) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActiveSection);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return undefined;

    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('reveal-in-view'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header activeSection={activeSection} onNavigate={setActiveSection} />
      <main>
        <Home />
      </main>
      <Footer activeSection={activeSection} onNavigate={setActiveSection} />
    </>
  );
}
