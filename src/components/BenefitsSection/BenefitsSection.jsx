import { ArrowRight, HandCoins, Headset, ShieldCheck } from 'lucide-react';
import { benefits } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import './BenefitsSection.css';

const ICONS = { ShieldCheck, HandCoins, Headset };

export default function BenefitsSection() {
  const { openSearch } = useApp();

  return (
    <section className="section benefits" aria-labelledby="benefits-title">
      <div className="container">
        <div className="benefits__head">
          <span className="eyebrow">Why KL Properties</span>
          <h2 className="section-heading" id="benefits-title">
            Kerala’s most trusted way to find a home
          </h2>
          <p className="section-sub">
            Verified listings, zero-brokerage options and expert guidance at every step — so you can decide with
            confidence.
          </p>
        </div>

        <div className="benefits__grid">
          {benefits.map((benefit) => {
            const Icon = ICONS[benefit.icon] || ShieldCheck;
            return (
              <article className="benefit" key={benefit.no}>
                <div className="benefit__top">
                  <span className="benefit__no" aria-hidden="true">
                    {benefit.no}
                  </span>
                  <span className="benefit__icon" aria-hidden="true">
                    <Icon size={26} />
                  </span>
                </div>
                <h3 className="benefit__title">{benefit.title}</h3>
                <p className="benefit__text">{benefit.text}</p>
                <button
                  type="button"
                  className="link-btn benefit__link"
                  onClick={() => openSearch(benefit.query, { summary: ['Why KL Properties', benefit.title] })}
                >
                  {benefit.link} <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
