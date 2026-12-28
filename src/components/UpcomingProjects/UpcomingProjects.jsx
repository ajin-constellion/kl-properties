import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Phone,
  Play,
  Sparkles,
} from 'lucide-react';
import { upcomingProjects } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import SmartImage from '../ui/SmartImage';
import './UpcomingProjects.css';

export default function UpcomingProjects() {
  const { openModal, openSearch } = useApp();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const total = upcomingProjects.length;
  const current = upcomingProjects[index];

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => clearInterval(timer);
  }, [playing, index, total]);

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section className="section up" aria-labelledby="up-title">
      <div className="container">
        <div className="up__stage">
          <AnimatePresence initial={false}>
            <motion.div
              key={current.id}
              className="up__slide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              <SmartImage src={current.image} alt={current.imageAlt} className="up__bg" imgClassName="up__img" fallbackLabel={current.name} />
            </motion.div>
          </AnimatePresence>
          <div className="up__scrim" aria-hidden="true" />

          <div className="up__content">
            <div className="up__top">
              <div className="up__heading">
                <span className="up__eyebrow">
                  <Sparkles size={14} aria-hidden="true" /> Upcoming projects · Early-bird access
                </span>
                <h2 id="up-title" className="up__section-title">
                  Get in before the crowds do
                </h2>
              </div>
              <div className="up__controls">
                <button
                  type="button"
                  className="up__ctrl"
                  onClick={() => setPlaying((prev) => !prev)}
                  aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                  aria-pressed={!playing}
                >
                  {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                  <span>{playing ? 'Pause' : 'Play'}</span>
                </button>
                <span className="up__count" aria-live="polite">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <button type="button" className="up__ctrl up__ctrl--icon" onClick={goPrev} aria-label="Previous upcoming project">
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button type="button" className="up__ctrl up__ctrl--icon" onClick={goNext} aria-label="Next upcoming project">
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="up__main">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="up__copy"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="up__badge">
                    <span className="up__badge-dot" aria-hidden="true" /> {current.badge}
                  </span>
                  <h3 className="up__name">{current.name}</h3>
                  <p className="up__dev">
                    {current.developer} <span aria-hidden="true">·</span> {current.config}
                  </p>
                  <p className="up__loc">
                    <MapPin size={15} aria-hidden="true" /> {current.location}
                  </p>
                  <div className="up__price">
                    <strong>{current.price}</strong>
                    <span>{current.priceNote}</span>
                  </div>
                  <ul className="up__benefits">
                    {current.benefits.map((benefit) => (
                      <li key={benefit}>
                        <CheckCircle2 size={17} aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="up__actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-lg"
                      onClick={() =>
                        openSearch(`${current.name}, ${current.location}`, {
                          summary: ['Upcoming project', 'Early-bird benefits', current.developer],
                        })
                      }
                    >
                      Explore project <ArrowRight size={18} aria-hidden="true" />
                    </button>
                    <span className="up__rera">
                      <BadgeCheck size={16} aria-hidden="true" /> RERA: {current.rera}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="up__bar">
            <div className="up__bar-info">
              <span className="up__bar-label">Early-bird price</span>
              <strong>
                {current.price} <small>{current.priceNote}</small>
              </strong>
            </div>
            <div className="up__bar-meta">
              <span>
                <CalendarDays size={15} aria-hidden="true" /> Possession {current.possession}
              </span>
              <span>
                <MapPin size={15} aria-hidden="true" /> {current.location}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-white up__bar-cta"
              onClick={() => openModal('contact', { project: { ...current, phone: current.phone } })}
            >
              <Phone size={16} aria-hidden="true" /> View Number
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
