import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { topCities } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import useScrollCarousel from '../../hooks/useScrollCarousel';
import SmartImage from '../ui/SmartImage';
import './TopCities.css';

export default function TopCities() {
  const { openSearch } = useApp();
  const { ref, canPrev, canNext, scrollPrev, scrollNext } = useScrollCarousel();

  return (
    <section className="section cities" aria-labelledby="cities-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Trending destinations</span>
            <h2 className="section-heading" id="cities-title">
              Explore Real Estate in Popular Kerala Cities
            </h2>
            <p className="section-sub">Explore homes, plots and commercial spaces in Kerala’s most searched real estate destinations.</p>
          </div>
          <div className="section-head__actions">
            <button type="button" className="carousel-chevron" onClick={scrollPrev} disabled={!canPrev} aria-label="Scroll cities left">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" className="carousel-chevron" onClick={scrollNext} disabled={!canNext} aria-label="Scroll cities right">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="cities__track" ref={ref}>
          {topCities.map((city) => (
            <button
              key={city.id}
              type="button"
              className="city-card"
              onClick={() => openSearch(`Property in ${city.name}`, { summary: ['Top city', city.count, 'Verified listings'] })}
            >
              <SmartImage src={city.image} alt={city.landmark} className="city-card__img" fallbackLabel={city.name} />
              <span className="city-card__shade" aria-hidden="true" />
              <span className="city-card__go" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
              <span className="city-card__content">
                <strong className="city-card__name">{city.name}</strong>
                <span className="city-card__count">{city.count} Properties</span>
                <span className="city-card__landmark">
                  <MapPin size={12} aria-hidden="true" /> {city.landmark}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
