import { ArrowRight } from 'lucide-react';
import { commercialSpaces } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import './CommercialSpaces.css';

function OfficeArt() {
  return (
    <svg viewBox="0 0 200 170" fill="none" aria-hidden="true">
      <circle cx="158" cy="34" r="24" fill="#FFFFFF" opacity="0.72" />
      <circle cx="158" cy="34" r="13" fill="#FFD23F" opacity="0.9" />
      {/* back tower */}
      <rect x="104" y="38" width="58" height="122" rx="6" fill="#3C6EA5" />
      <rect x="114" y="52" width="10" height="10" rx="2" fill="#E8F1FB" />
      <rect x="132" y="52" width="10" height="10" rx="2" fill="#E8F1FB" />
      <rect x="114" y="72" width="10" height="10" rx="2" fill="#E8F1FB" />
      <rect x="132" y="72" width="10" height="10" rx="2" fill="#E8F1FB" />
      <rect x="114" y="92" width="10" height="10" rx="2" fill="#E8F1FB" />
      <rect x="132" y="92" width="10" height="10" rx="2" fill="#E8F1FB" />
      <rect x="114" y="112" width="10" height="10" rx="2" fill="#E8F1FB" opacity="0.55" />
      <rect x="132" y="112" width="10" height="10" rx="2" fill="#E8F1FB" opacity="0.55" />
      {/* front tower */}
      <rect x="36" y="62" width="72" height="98" rx="7" fill="#0078DB" />
      <rect x="36" y="62" width="72" height="16" rx="7" fill="#3C9CFC" />
      <rect x="48" y="90" width="12" height="9" rx="2" fill="#D6EBFF" />
      <rect x="66" y="90" width="12" height="9" rx="2" fill="#D6EBFF" />
      <rect x="84" y="90" width="12" height="9" rx="2" fill="#D6EBFF" />
      <rect x="48" y="106" width="12" height="9" rx="2" fill="#D6EBFF" />
      <rect x="66" y="106" width="12" height="9" rx="2" fill="#D6EBFF" />
      <rect x="84" y="106" width="12" height="9" rx="2" fill="#D6EBFF" />
      <rect x="48" y="122" width="12" height="9" rx="2" fill="#D6EBFF" opacity="0.85" />
      <rect x="84" y="122" width="12" height="9" rx="2" fill="#D6EBFF" opacity="0.85" />
      <rect x="66" y="136" width="14" height="24" rx="2" fill="#041533" />
      {/* ground */}
      <path d="M12 160h176" stroke="#041533" strokeWidth="4" strokeLinecap="round" opacity="0.32" />
      <path d="M158 44c6-8 16-6 18 2M178 44c4-5 10-4 11 1" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

function RetailArt() {
  return (
    <svg viewBox="0 0 200 170" fill="none" aria-hidden="true">
      <circle cx="38" cy="32" r="22" fill="#FFFFFF" opacity="0.65" />
      {/* building */}
      <rect x="34" y="42" width="132" height="118" rx="8" fill="#041533" />
      <rect x="34" y="42" width="132" height="34" rx="8" fill="#B45309" />
      <rect x="58" y="52" width="84" height="14" rx="7" fill="#FFD23F" />
      {/* awning */}
      <path d="M28 78h144l8 20H20z" fill="#FFFFFF" />
      <path d="M28 78h18l-6 20H20z" fill="#0078DB" />
      <path d="M64 78h18l-5 20H59z" fill="#0078DB" />
      <path d="M100 78h18l-4 20H96z" fill="#0078DB" />
      <path d="M136 78h18l-3 20H133z" fill="#0078DB" />
      <path d="M172 78h0l8 20h-11z" fill="#0078DB" />
      {/* display window */}
      <rect x="46" y="108" width="58" height="40" rx="4" fill="#BFE1FF" />
      <path d="M75 108v40M46 128h58" stroke="#041533" strokeWidth="3" />
      <path d="M52 142l12-10 8 6 10-12 14 16z" fill="#3C9CFC" opacity="0.6" />
      {/* door */}
      <rect x="116" y="108" width="34" height="52" rx="4" fill="#0078DB" />
      <rect x="122" y="114" width="22" height="18" rx="3" fill="#8CC6FF" opacity="0.75" />
      <circle cx="124" cy="136" r="2.6" fill="#FFD23F" />
      {/* plant + ground */}
      <path d="M22 160v-14" stroke="#041533" strokeWidth="4" strokeLinecap="round" />
      <circle cx="22" cy="136" r="10" fill="#27AE60" />
      <circle cx="14" cy="146" r="7" fill="#1E8E4E" />
      <path d="M8 160h184" stroke="#041533" strokeWidth="4" strokeLinecap="round" opacity="0.32" />
    </svg>
  );
}

export default function CommercialSpaces() {
  const { openSearch } = useApp();

  return (
    <section className="section comm" aria-labelledby="comm-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Commercial real estate</span>
            <h2 className="section-heading" id="comm-title">
              Spaces that move your business forward
            </h2>
            <p className="section-sub">
              From Grade-A offices to high-street retail and fulfilment centres — find the right commercial address with
              verified listings.
            </p>
          </div>
        </div>

        <div className="comm__grid">
          {commercialSpaces.map((card) => (
            <article className={`comm-card comm-card--${card.theme}`} key={card.id}>
              <div className="comm-card__top">
                <span className="comm-card__eyebrow">{card.eyebrow}</span>
                <h3 className="comm-card__title">{card.title}</h3>
                <p className="comm-card__text">{card.text}</p>
                <div className="comm-card__chips">
                  {card.chips.map((chip) => (
                    <span className="comm-card__chip" key={chip}>
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <div className="comm-card__art" aria-hidden="true">
                {card.theme === 'cool' ? <OfficeArt /> : <RetailArt />}
              </div>

              <div className="comm-card__foot">
                <div className="comm-card__stats">
                  {card.stats.map((stat) => (
                    <div key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn comm-card__cta"
                  onClick={() => openSearch(card.query, { summary: ['Commercial spaces', card.eyebrow] })}
                >
                  {card.cta} <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
