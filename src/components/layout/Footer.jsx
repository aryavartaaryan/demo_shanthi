import { programmes, navLinks, booking, brand } from '../../data/content';
import Reveal from '../ui/Reveal';
import ParallaxImg from '../ui/ParallaxImg';
import { ArrowUp, Instagram, Mail, Lotus } from '../ui/Icons';
import { goSection } from '../../lib/router';

export default function Footer({ onBook, onOpenProgramme }) {
  const year = new Date().getFullYear();
  const quick = [
    ...navLinks.filter((l) => !l.mega),
    { label: 'Discover Your Path', href: '/discover-your-path' },
  ];

  const go = (e, href) => {
    e.preventDefault();
    goSection(e, href);
  };

  return (
    <footer className="footer" id="site-footer" aria-label="Site footer">
      <div className="footer__strip" aria-hidden="true">
        <ParallaxImg
          src="/images/nature/ridge-sunrise.webp"
          alt=""
          strength={3}
          position="50% 62%"
          loading="lazy"
        />
      </div>

      <div className="container footer__inner">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" className="footer__logo" onClick={(e) => go(e, '#home')} aria-label="Shanthi Akula — back to top">
              <span className="footer__logo-mark" aria-hidden="true">
                <Lotus size={20} />
              </span>
              <strong>Shanthi Akula</strong>
            </a>
            <p className="footer__motto">
              “Transformation begins when you reconnect with yourself.”
            </p>
            <p>
              A safe, compassionate space for healing, empowerment and meaningful personal
              growth — guided by nature and offered with care.
            </p>
            <div className="footer__social">
              <a href={booking.instagram.url} target="_blank" rel="noopener noreferrer" aria-label={`Instagram — ${booking.instagram.handle}`}>
                <Instagram size={17} />
              </a>
              <a href={`mailto:${booking.email}`} aria-label="Email Shanthi">
                <Mail size={17} />
              </a>
            </div>
          </div>

          <nav className="footer__col" aria-label="Quick navigation">
            <h4>Explore</h4>
            <ul>
              {quick.map((l) => (
                <li key={l.id}>
                  <a href={l.href} onClick={(e) => go(e, l.href)}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Therapies and programmes">
            <h4>Therapies & Programmes</h4>
            <ul>
              {programmes.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => onOpenProgramme(p.id)}>
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h4>Begin</h4>
            <ul>
              <li>
                <button type="button" onClick={onBook} style={{ color: 'var(--champagne)', fontWeight: 700 }}>
                  Book a Free Clarity Call
                </button>
              </li>
            </ul>
            <div style={{ marginTop: 22, display: 'grid', gap: 14 }}>
              <span className="footer__contact-item">
                <Mail size={16} />
                <a href={`mailto:${booking.email}`}>{booking.email}</a>
              </span>
              <span className="footer__contact-item">
                <Instagram size={16} />
                <a href={booking.instagram.url} target="_blank" rel="noopener noreferrer">
                  {booking.instagram.handle}
                </a>
              </span>
              <span className="footer__contact-item">
                <Lotus size={16} />
                <span>Sessions held online, worldwide</span>
              </span>
            </div>
            <p className="footer__contact-note">
              A phone number and studio address are not yet published — email is the fastest
              way to reach Shanthi directly.
            </p>
          </div>
        </div>

        <Reveal variant="clip" duration={1.4} amount={0.2} className="footer__giant-wrap">
          <div className="footer__giant" aria-hidden="true">
            Shanthi Akula
          </div>
        </Reveal>

        <div className="footer__bottom">
          <span>© {year} Shanthi Akula. All rights reserved.</span>
          <span style={{ letterSpacing: '0.18em', fontSize: '0.62rem', textTransform: 'uppercase', fontWeight: 700, opacity: 0.75 }}>
            {brand.tagline}
          </span>
          <a href="#home" className="footer__top-link" onClick={(e) => go(e, '#home')}>
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
