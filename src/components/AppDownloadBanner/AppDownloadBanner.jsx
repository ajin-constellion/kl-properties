import { Apple, CheckCircle2, Download, Heart, Home, Search, Smartphone, Star, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SmartImage from '../ui/SmartImage';
import './AppDownloadBanner.css';

const APP_POINTS = [
  'Verified listings with real photos and RERA details',
  'Instant alerts on new launches and price drops',
  'Shortlist, compare and contact builders on the move',
  'Exclusive app-only offers and zero-brokerage deals',
];

const MINI_PROPERTY_IMAGE = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=500&q=70';

function Skyline() {
  return (
    <svg className="appb__skyline" viewBox="0 0 560 212" fill="none" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle cx="438" cy="62" r="46" fill="#FFDCA6" />
      <circle cx="438" cy="62" r="30" fill="#FFCB7D" opacity="0.65" />
      <path
        d="M0 212V152h38v-28h24v44h30V98h34v114h22v-52h34v52h30V74h30v138h22v-72h36v72h24V112h32v100h22V86h34v126h22v-46h32v46h22v-68h34v68h26v-40h24v40z"
        fill="#EFCB9B"
      />
      <g fill="#FFFFFF" opacity="0.45">
        <rect x="90" y="110" width="8" height="8" rx="1.5" />
        <rect x="104" y="110" width="8" height="8" rx="1.5" />
        <rect x="90" y="126" width="8" height="8" rx="1.5" />
        <rect x="104" y="126" width="8" height="8" rx="1.5" />
        <rect x="90" y="142" width="8" height="8" rx="1.5" />
        <rect x="186" y="88" width="8" height="8" rx="1.5" />
        <rect x="200" y="88" width="8" height="8" rx="1.5" />
        <rect x="186" y="104" width="8" height="8" rx="1.5" />
        <rect x="200" y="104" width="8" height="8" rx="1.5" />
        <rect x="186" y="120" width="8" height="8" rx="1.5" />
        <rect x="200" y="120" width="8" height="8" rx="1.5" />
        <rect x="186" y="136" width="8" height="8" rx="1.5" />
        <rect x="366" y="100" width="8" height="8" rx="1.5" />
        <rect x="380" y="100" width="8" height="8" rx="1.5" />
        <rect x="366" y="116" width="8" height="8" rx="1.5" />
        <rect x="380" y="116" width="8" height="8" rx="1.5" />
        <rect x="366" y="132" width="8" height="8" rx="1.5" />
        <rect x="380" y="132" width="8" height="8" rx="1.5" />
      </g>
      <path d="M0 212h560" stroke="#E3B983" strokeWidth="3" />
    </svg>
  );
}

export default function AppDownloadBanner() {
  const { showToast } = useApp();

  return (
    <section className="section appb" aria-labelledby="appb-title">
      <div className="container">
        <div className="appb__banner">
          <div className="appb__copy">
            <span className="appb__eyebrow">
              <Smartphone size={14} aria-hidden="true" /> KL Properties app
            </span>
            <h2 className="appb__title" id="appb-title">
              Find your dream home on the go
            </h2>
            <p className="appb__text">
              Search verified properties, get instant alerts on new launches and talk to owners directly — all from your
              phone.
            </p>

            <ul className="appb__checks">
              {APP_POINTS.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="appb__stores">
              <button
                type="button"
                className="store-badge"
                onClick={() => showToast('Opening Google Play Store… (demo)', 'info')}
                aria-label="Get the KL Properties app on Google Play"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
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
              <button
                type="button"
                className="store-badge"
                onClick={() => showToast('Opening the App Store… (demo)', 'info')}
                aria-label="Download the KL Properties app on the App Store"
              >
                <Apple size={23} fill="currentColor" aria-hidden="true" />
                <span>
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>
              </button>
            </div>

            <div className="appb__proof">
              <span className="appb__rating">
                <strong>4.6</strong>
                <span className="appb__stars" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={13} fill="currentColor" />
                  ))}
                </span>
              </span>
              <span className="appb__proof-sep" aria-hidden="true" />
              <span>
                Trusted by <strong>5 crore+</strong> home seekers
              </span>
            </div>
          </div>

          <div className="appb__visual" aria-hidden="true">
            <Skyline />

            <div className="appb__phone-wrap">
              <div className="appb__phone">
                <span className="appb__phone-notch" />
                <div className="appb__phone-screen">
                  <div className="appb__mini-head">
                    <span className="appb__mini-logo">
                      KL <span>Properties</span>
                    </span>
                    <span className="appb__mini-avatar">
                      <User size={10} />
                    </span>
                  </div>

                  <div className="appb__mini-search">
                    <Search size={12} />
                    <span>3 BHK in Kakkanad, Kochi</span>
                  </div>

                  <div className="appb__mini-card">
                    <SmartImage src={MINI_PROPERTY_IMAGE} alt="" className="appb__mini-img" fallbackLabel="Featured home" />
                    <div className="appb__mini-body">
                      <span className="appb__mini-tag">Featured</span>
                      <strong>Skyline Marine Drive</strong>
                      <small>Marine Drive, Kochi</small>
                      <div className="appb__mini-price">
                        <b>₹1.35 Cr*</b>
                        <span>3 &amp; 4 BHK</span>
                      </div>
                    </div>
                  </div>

                  <div className="appb__mini-row">
                    <span className="appb__mini-thumb" />
                    <span className="appb__mini-lines">
                      <i style={{ width: '72%' }} />
                      <i style={{ width: '48%' }} />
                    </span>
                    <span className="appb__mini-heart">
                      <Heart size={11} />
                    </span>
                  </div>

                  <div className="appb__mini-nav">
                    <Home size={14} />
                    <Search size={14} />
                    <Heart size={14} />
                    <User size={14} />
                  </div>
                </div>
              </div>
            </div>

            <div className="appb__pill appb__pill--downloads">
              <span className="appb__pill-icon">
                <Download size={16} />
              </span>
              <span>
                <strong>5M+</strong>
                <small>Downloads</small>
              </span>
            </div>

            <div className="appb__pill appb__pill--rating">
              <Star size={15} fill="currentColor" />
              <span>
                <strong>4.6 ★</strong>
                <small>Play Store rating</small>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
