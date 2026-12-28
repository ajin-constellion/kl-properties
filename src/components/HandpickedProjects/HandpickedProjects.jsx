import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, CalendarDays, MapPin, Phone, Star } from 'lucide-react';
import { handpickedProjects } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import SmartImage from '../ui/SmartImage';
import './HandpickedProjects.css';

export default function HandpickedProjects() {
  const { openModal, openSearch, shortlist, toggleShortlist } = useApp();

  return (
    <section className="section hp" aria-labelledby="hp-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Handpicked for you</span>
            <h2 className="section-heading" id="hp-title">
              Handpicked residential projects
            </h2>
            <p className="section-sub">
              Editor-curated projects with strong construction progress, trusted developers and verified RERA approvals.
            </p>
          </div>
          <div className="section-head__actions">
            <button
              type="button"
              className="link-btn"
              onClick={() => openSearch('Handpicked residential projects in Kerala', { summary: ['Handpicked', 'RERA registered', 'Top developers'] })}
            >
              View all projects <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="hp__grid">
          {handpickedProjects.map((project) => {
            const saved = shortlist.some((item) => item.id === project.id);
            return (
              <article className="hp-card" key={project.id}>
                <div className="hp-card__media">
                  <SmartImage src={project.image} alt={`${project.name} by ${project.developer}`} className="hp-card__img" fallbackLabel={project.name} />
                  <span className="hp-card__shade" aria-hidden="true" />
                  <span className="badge badge--featured hp-card__featured">Featured</span>
                  <motion.button
                    type="button"
                    className={`hp-card__star ${saved ? 'is-active' : ''}`}
                    onClick={() => toggleShortlist(project)}
                    aria-pressed={saved}
                    aria-label={saved ? `Remove ${project.name} from shortlist` : `Shortlist ${project.name}`}
                    whileTap={{ scale: 0.82 }}
                    animate={saved ? { scale: [1, 1.32, 0.94, 1], rotate: [0, -16, 12, 0] } : { scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 480, damping: 14 }}
                  >
                    <Star size={17} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
                  </motion.button>
                </div>

                <div className="hp-card__body">
                  <h3 className="hp-card__name clamp-1">{project.name}</h3>
                  <p className="hp-card__dev clamp-1">{project.developer}</p>
                  <p className="hp-card__loc clamp-1" title={project.location}>
                    <MapPin size={13} aria-hidden="true" /> {project.location}
                  </p>

                  <div className="hp-card__price-row">
                    <strong>{project.price}</strong>
                    <span>{project.priceNote}</span>
                  </div>

                  <div className="hp-card__chips">
                    <span className="chip hp-card__chip">{project.config}</span>
                    <span className="hp-card__possession">
                      <CalendarDays size={13} aria-hidden="true" /> {project.possession}
                    </span>
                  </div>

                  <p className="hp-card__rera clamp-1" title={`RERA: ${project.rera}`}>
                    <BadgeCheck size={14} aria-hidden="true" /> RERA: {project.rera}
                  </p>

                  <button type="button" className="btn btn-primary btn-sm btn-block hp-card__cta" onClick={() => openModal('contact', { project })}>
                    <Phone size={15} aria-hidden="true" /> View Number
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
