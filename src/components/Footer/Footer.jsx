import { useEffect, useState } from 'react';
import { Apple, ArrowUp, Clock, Facebook, Instagram, Linkedin, Mail, Phone, Twitter, Youtube } from 'lucide-react';
import { footerData } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import './Footer.css';

const SOCIALS = [
  { label: 'Facebook', Icon: Facebook },
  { label: 'Instagram', Icon: Instagram },
  { label: 'X (Twitter)', Icon: Twitter },
  { label: 'LinkedIn', Icon: Linkedin },
  { label: 'YouTube', Icon: Youtube },
];

export default function Footer() {
  const { openSearch, showToast } = useApp();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 640);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <footer className="footer" id="footer">
        <div className="container">
          <div className="footer__top">
            <div className="footer__brand">
              <a
                className="footer__logo"
                href="#top"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToTop();
                }}
                aria-label="KL Properties — back to top"
              >
                <span className="footer__logo-mark" aria-hidden="true">KL</span>
                <span className="footer__logo-text">Properties</span>
              </a>
              <p className="footer__about">{footerData.about}</p>

              <div className="footer__socials" aria-label="KL Properties on social media">
                {SOCIALS.map(({ label, Icon }) => (
                  <button
                    key={label}
                    type="button"
                    className="footer__social"
                    aria-label={label}
                    onClick={() => showToast(`Follow KL Properties on ${label} (demo link)`, 'info')}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div className="footer__apps">
                <button type="button" className="footer__store" onClick={() => showToast('Opening Google Play Store… (demo)', 'info')}>
                  <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
                    <path d="M3.6 2.3 13.5 12 3.6 21.7c-.4-.3-.6-.8-.6-1.4V3.7c0-.6.2-1.1.6-1.4z" fill="#3c9cfc" />
                    <path d="m13.5 12 3.6-3.6 3.7 2.1c1 .6 1 2 0 2.6l-3.7 2.1L13.5 12z" fill="#ffd23f" />
                    <path d="M3.6 2.3c.4-.3 1-.3 1.5 0l12 6.1-3.6 3.6L3.6 2.3z" fill="#27ae60" />
                    <path d="M3.6 21.7c.4.3 1 .3 1.5 0l12-6.1-3.6-3.6-9.9 9.7z" fill="#e5484d" />
                  </svg>
                  <span>
                    <small>Get it on</small>
                    <strong>Google Play</strong>
                  </span>
                </button>
                <button type="button" className="footer__store" onClick={() => showToast('Opening the App Store… (demo)', 'info')}>
                  <Apple size={20} fill="currentColor" aria-hidden="true" />
                  <span>
                    <small>Download on the</small>
                    <strong>App Store</strong>
                  </span>
                </button>
              </div>
            </div>

            <div className="footer__col">
              <h3 className="footer__title">Company</h3>
              <ul className="footer__list">
                {footerData.company.map((link) => (
                  <li key={link}>
                    <button type="button" className="footer__link" onClick={() => openSearch(`${link} · KL Properties`)}>
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <h3 className="footer__title">Our Partners</h3>
              <ul className="footer__list">
                {footerData.partners.map((partner) => (
                  <li key={partner}>
                    <button
                      type="button"
                      className="footer__link"
                      onClick={() => showToast(`${partner} — partner site (demo link)`, 'info')}
                    >
                      {partner}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__col footer__col--contact">
              <h3 className="footer__title">Contact Us</h3>
              <address className="footer__contact">
                <strong>{footerData.contact.company}</strong>
                {footerData.contact.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
              <a className="footer__contact-row" href="tel:18004155055">
                <Phone size={15} aria-hidden="true" />
                <span>
                  {footerData.contact.phone} <small>Toll-free</small>
                </span>
              </a>
              <a className="footer__contact-row" href="mailto:feedback@klproperties.com">
                <Mail size={15} aria-hidden="true" />
                <span>{footerData.contact.email}</span>
              </a>
              <p className="footer__hours">
                <Clock size={14} aria-hidden="true" /> {footerData.contact.hours}
              </p>
            </div>
          </div>

          <div className="footer__legal">
            <p>{footerData.legal}</p>
          </div>

          <div className="footer__bottom">
            <p>{footerData.copyright}</p>
            <ul>
              {footerData.legalLinks.map((link) => (
                <li key={link}>
                  <button type="button" onClick={() => showToast(`${link} — opened in demo mode`, 'info')}>
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`to-top ${showTop ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </>
  );
}
