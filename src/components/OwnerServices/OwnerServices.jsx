import { ArrowRight, BadgeIndianRupee, FileSignature, UserCheck, Wallet } from 'lucide-react';
import { ownerServices } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import './OwnerServices.css';

const ICONS = { BadgeIndianRupee, FileSignature, UserCheck, Wallet };

function OwnerIllustration() {
  return (
    <svg className="os-illus" viewBox="0 0 230 180" fill="none" aria-hidden="true">
      <circle cx="158" cy="112" r="74" fill="#FFE1B4" opacity="0.7" />
      <circle cx="42" cy="42" r="22" fill="#FFD08A" opacity="0.6" />
      {/* background tower */}
      <rect x="142" y="58" width="58" height="102" rx="9" fill="#F4C58A" />
      <rect x="153" y="72" width="12" height="12" rx="2.5" fill="#FFF7EC" />
      <rect x="174" y="72" width="12" height="12" rx="2.5" fill="#FFF7EC" />
      <rect x="153" y="94" width="12" height="12" rx="2.5" fill="#FFF7EC" />
      <rect x="174" y="94" width="12" height="12" rx="2.5" fill="#FFF7EC" />
      <rect x="153" y="116" width="12" height="12" rx="2.5" fill="#FFF7EC" />
      <rect x="174" y="116" width="12" height="12" rx="2.5" fill="#FFF7EC" />
      {/* main house */}
      <path d="M42 112 98 66l56 46v58H42z" fill="#FFFFFF" />
      <path d="M36 116 98 64l62 52" stroke="#041533" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="85" y="122" width="26" height="44" rx="4" fill="#0078db" />
      <circle cx="105" cy="145" r="2.6" fill="#FFD23F" />
      <rect x="56" y="118" width="18" height="18" rx="3" fill="#FFD23F" />
      <rect x="122" y="118" width="18" height="18" rx="3" fill="#FFD23F" />
      <path d="M56 127h18M65 118v18M122 127h18M131 118v18" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" />
      {/* key badge */}
      <circle cx="186" cy="40" r="24" fill="#041533" />
      <circle cx="178" cy="40" r="7" stroke="#FFD23F" strokeWidth="3.4" />
      <path d="M185 40h16M195 40v6M200 40v5" stroke="#FFD23F" strokeWidth="3.4" strokeLinecap="round" />
      {/* ground */}
      <path d="M14 170h202" stroke="#041533" strokeWidth="5" strokeLinecap="round" />
      <path d="M30 162h14M120 162h18" stroke="#041533" strokeWidth="4" strokeLinecap="round" opacity="0.25" />
    </svg>
  );
}

export default function OwnerServices() {
  const { openModal, showToast, user } = useApp();

  const handleExplore = () => {
    if (user) {
      showToast('Your owner toolkit is ready — explore valuation, agreements and more.', 'info');
    } else {
      openModal('login', { intent: 'owner-services' });
    }
  };

  return (
    <section className="section os" aria-labelledby="os-title">
      <div className="container">
        <div className="os__grid">
          <div className="os__card">
            <span className="os__eyebrow">{ownerServices.eyebrow}</span>
            <h2 className="os__title" id="os-title">
              {ownerServices.title}
            </h2>
            <p className="os__text">{ownerServices.text}</p>
            <button type="button" className="btn os__cta" onClick={handleExplore}>
              {ownerServices.cta} <ArrowRight size={18} aria-hidden="true" />
            </button>
            <OwnerIllustration />
          </div>

          <ul className="os__services">
            {ownerServices.items.map((item) => {
              const Icon = ICONS[item.icon] || BadgeIndianRupee;
              return (
                <li className="os-item" key={item.title}>
                  <span className="os-item__icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <h3 className="os-item__title">{item.title}</h3>
                  <p className="os-item__text">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
