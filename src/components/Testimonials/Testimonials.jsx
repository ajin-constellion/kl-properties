import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../../data/mockData';
import useVisibleSlides from '../../hooks/useVisibleSlides';
import './Testimonials.css';

const GAP = 18;

export default function Testimonials() {
  const visible = useVisibleSlides(
    [
      [1024, 3],
      [680, 2],
      [0, 1],
    ],
    3,
  );
  const maxIndex = Math.max(0, testimonials.length - visible);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const safeIndex = Math.min(index, maxIndex);
  const translate = `translateX(calc(${(-safeIndex * 100) / visible}% - ${(safeIndex * GAP) / visible}px))`;

  return (
    <section className="section tm" aria-labelledby="tm-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Loved by millions</span>
            <h2 className="section-heading" id="tm-title">
              What our customers and partners say
            </h2>
            <p className="section-sub">
              Real stories from homeowners, tenants, owners, builders and investors who found their address on KL Properties.
            </p>
          </div>
          <div className="section-head__actions">
            <button
              type="button"
              className="carousel-chevron"
              onClick={() => setIndex(Math.max(0, safeIndex - 1))}
              disabled={safeIndex === 0}
              aria-label="Previous testimonials"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="carousel-chevron"
              onClick={() => setIndex(Math.min(maxIndex, safeIndex + 1))}
              disabled={safeIndex >= maxIndex}
              aria-label="Next testimonials"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="tm__viewport" role="group" aria-roledescription="carousel" aria-label="Customer testimonials">
          <div className="tm__track" style={{ transform: translate }}>
            {testimonials.map((item, itemIndex) => {
              const isVisible = itemIndex >= safeIndex && itemIndex < safeIndex + visible;
              return (
                <div
                  className="tm__slide"
                  key={item.id}
                  style={{ flexBasis: `calc((100% - ${(visible - 1) * GAP}px) / ${visible})` }}
                  aria-hidden={!isVisible}
                >
                  <figure className="tm-card">
                    <div className="tm-card__top">
                      <span className="tm-card__quote-icon" aria-hidden="true">
                        <Quote size={19} />
                      </span>
                      <span className="tm-card__stars" aria-label={`Rated ${item.rating} out of 5`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={15}
                            aria-hidden="true"
                            className={star <= item.rating ? 'is-on' : ''}
                            fill={star <= item.rating ? 'currentColor' : 'none'}
                          />
                        ))}
                      </span>
                    </div>
                    <blockquote className="tm-card__quote">“{item.quote}”</blockquote>
                    <figcaption className="tm-card__person">
                      <span className={`tm-avatar tm-avatar--${item.tone}`} aria-hidden="true">
                        {item.initials}
                      </span>
                      <span className="tm-person__info">
                        <strong>{item.name}</strong>
                        <span className="tm-person__role">{item.role}</span>
                        <small>{item.meta}</small>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              );
            })}
          </div>
        </div>

        <div className="tm__dots carousel-dots">
          {Array.from({ length: maxIndex + 1 }).map((_, dotIndex) => (
            <button
              key={`tm-dot-${dotIndex}`}
              type="button"
              className={`carousel-dot ${dotIndex === safeIndex ? 'is-active' : ''}`}
              onClick={() => setIndex(dotIndex)}
              aria-label={`Show testimonial group ${dotIndex + 1}`}
              aria-current={dotIndex === safeIndex ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
