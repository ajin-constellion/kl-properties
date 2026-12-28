import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { exploreOptions } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import useScrollCarousel from '../../hooks/useScrollCarousel';
import SmartImage from '../ui/SmartImage';
import './ExploreOptions.css';

export default function ExploreOptions() {
  const { openSearch } = useApp();
  const { ref, canPrev, canNext, scrollPrev, scrollNext } = useScrollCarousel();

  return (
    <section className="section section--tight explore" aria-labelledby="explore-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Explore your way</span>
            <h2 className="section-heading" id="explore-title">
              Explore real estate options
            </h2>
          </div>
          <div className="section-head__actions">
            <button type="button" className="carousel-chevron" onClick={scrollPrev} disabled={!canPrev} aria-label="Scroll options left">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className="carousel-chevron" onClick={scrollNext} disabled={!canNext} aria-label="Scroll options right">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="explore__track carousel-track" ref={ref}>
          {exploreOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className="explore-card"
              onClick={() => openSearch(option.title, { summary: ['Handpicked collection', option.count] })}
            >
              <SmartImage src={option.image} alt={option.title} className="explore-card__media" fallbackLabel={option.title} />
              <span className="explore-card__overlay" aria-hidden="true" />
              <span className="explore-card__body">
                <strong className="explore-card__title">{option.title}</strong>
                <span className="explore-card__count">{option.count}</span>
              </span>
              <span className="explore-card__arrow" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
