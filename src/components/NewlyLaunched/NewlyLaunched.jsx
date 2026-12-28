import { ArrowRight, BadgeCheck, BadgePercent, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { newlyLaunchedBenefits, newlyLaunchedProjects } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import useScrollCarousel from '../../hooks/useScrollCarousel';
import SmartImage from '../ui/SmartImage';
import './NewlyLaunched.css';

export default function NewlyLaunched() {
  const { openModal, openSearch } = useApp();
  const { ref, canPrev, canNext, scrollPrev, scrollNext } = useScrollCarousel();

  return (
    <section className="section nl" aria-labelledby="nl-title">
      <div className="container">
        <div className="nl__band">
          <div className="nl__aside">
            <span className="eyebrow">
              <ShieldCheck size={14} aria-hidden="true" /> Newly launched projects
            </span>
            <h2 className="nl__title" id="nl-title">
              Be the first to live at tomorrow’s most sought-after addresses
            </h2>
            <p className="nl__sub">
              Handpicked, RERA-registered launches from Kerala’s most trusted developers — with exclusive
              pre-launch benefits for KL Properties buyers.
            </p>
            <ul className="nl__benefits">
              {newlyLaunchedBenefits.map((benefit) => (
                <li key={benefit}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="nl__aside-foot">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openSearch('New launch projects in Kerala', { summary: ['Newly launched', 'RERA registered', 'Zero brokerage'] })}
              >
                View all new launches <ArrowRight size={17} aria-hidden="true" />
              </button>
              <div className="nl__arrows">
                <button type="button" className="carousel-chevron" onClick={scrollPrev} disabled={!canPrev} aria-label="Previous newly launched projects">
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" className="carousel-chevron" onClick={scrollNext} disabled={!canNext} aria-label="Next newly launched projects">
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="nl__carousel">
            <div className="nl__track carousel-track" ref={ref}>
              {newlyLaunchedProjects.map((project) => (
                <article className="nl-card" key={project.id}>
                  <div className="nl-card__head">
                    <span className="nl-card__ribbon">{project.tag}</span>
                    <span className="nl-card__rera-badge" title={`RERA: ${project.rera}`}>
                      <ShieldCheck size={12} aria-hidden="true" /> RERA
                    </span>
                    <div className="nl-card__photo">
                      <SmartImage src={project.image} alt={`${project.name} by ${project.developer}`} fallbackLabel={project.name} />
                    </div>
                  </div>

                  <div className="nl-card__body">
                    <h3 className="nl-card__name clamp-1">{project.name}</h3>
                    <p className="nl-card__dev clamp-1">{project.developer}</p>
                    <p className="nl-card__loc clamp-1">
                      <MapPin size={13} aria-hidden="true" /> {project.location}
                    </p>

                    <div className="nl-card__tags">
                      <span className="pill nl-card__config">{project.config}</span>
                    </div>

                    <div className="nl-card__price-row">
                      <strong>{project.price}</strong>
                      <span>{project.priceNote}</span>
                    </div>

                    <p className="nl-card__rera clamp-1" title={`RERA: ${project.rera}`}>
                      <BadgeCheck size={14} aria-hidden="true" /> RERA: {project.rera}
                    </p>
                    <p className="nl-card__possession">
                      <CalendarDays size={13} aria-hidden="true" /> Possession by {project.possession}
                    </p>

                    <div className="nl-card__zero">
                      <BadgePercent size={14} aria-hidden="true" /> @zero brokerage
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary btn-sm btn-block nl-card__cta"
                      onClick={() => openModal('contact', { project })}
                    >
                      <Phone size={15} aria-hidden="true" /> View Number
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
