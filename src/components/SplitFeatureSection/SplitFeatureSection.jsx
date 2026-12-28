import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SmartImage from '../ui/SmartImage';
import './SplitFeatureSection.css';

const PAGE_SIZE = 4;

function ArticleSkeleton() {
  return (
    <div className="article-card article-card--skeleton" aria-hidden="true">
      <span className="article-card__thumb skeleton" />
      <span className="article-card__body">
        <span className="skeleton skeleton-line" style={{ width: '44%' }} />
        <span className="skeleton skeleton-line skeleton-line--lg" style={{ width: '94%' }} />
        <span className="skeleton skeleton-line skeleton-line--lg" style={{ width: '70%' }} />
        <span className="skeleton skeleton-line" style={{ width: '34%' }} />
      </span>
    </div>
  );
}

/**
 * Reusable KL Properties-style split section:
 *  photo + copy + CTA, with an overlapping floating "Top articles" card
 *  (category tabs with sliding underline, 350ms shimmer skeleton on tab
 *  switch, 2-column grid with pagination).
 */
export default function SplitFeatureSection({ section }) {
  const { openSearch, openModal, showToast, user } = useApp();
  const [tabId, setTabId] = useState(section.articleTabs[0].id);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const activeTab = section.articleTabs.find((tab) => tab.id === tabId) || section.articleTabs[0];
  const totalPages = Math.max(1, Math.ceil(activeTab.articles.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages - 1);
  const visibleArticles = activeTab.articles.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const handleTabChange = (nextId) => {
    if (nextId === tabId && !loading) return;
    setTabId(nextId);
    setPage(0);
    setLoading(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setLoading(false);
      timerRef.current = null;
    }, 350);
  };

  const handleCta = () => {
    if (section.ctaKind === 'post-property') {
      if (user) {
        showToast('Opening the property listing form…', 'info');
      } else {
        openModal('login', { intent: 'post-property' });
      }
      return;
    }
    openSearch(section.ctaQuery, { summary: ['Curated collection', section.title] });
  };

  const handleArticle = (article) => {
    openSearch(article.title, { mode: 'article', article, summary: [article.category, article.readTime, article.date] });
  };

  return (
    <section
      className={`section split split--${section.theme} ${section.reverse ? 'split--reverse' : ''}`}
      id={section.id}
      aria-labelledby={`${section.id}-title`}
    >
      <div className="container">
        <div className="split__grid">
          <div className="split__media">
            <div className="split__photo">
              <SmartImage src={section.image} alt={section.imageAlt} className="split__img" fallbackLabel={section.title} />
            </div>
            <div className="split__stat">
              <strong>{section.stat.value}</strong>
              <span>{section.stat.label}</span>
            </div>
          </div>

          <div className="split__copy">
            <span className="eyebrow split__eyebrow">{section.eyebrow}</span>
            <h2 className="split__title" id={`${section.id}-title`}>
              {section.title}
            </h2>
            <p className="split__text">{section.copy}</p>
            <ul className="split__points">
              {section.points.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={17} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="split__actions">
              <button type="button" className="btn btn-lg split__cta" onClick={handleCta}>
                {section.cta} <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Floating Top articles card */}
        <div className="split-articles">
          <div className="split-articles__head">
            <div className="split-articles__heading">
              <span className="split-articles__icon" aria-hidden="true">
                <FileText size={17} />
              </span>
              <h3>Top articles</h3>
            </div>
            <div className="split-articles__tabs" role="tablist" aria-label={`Top ${section.title} articles`}>
              {section.articleTabs.map((tab) => {
                const active = tab.id === tabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`split-articles__tab ${active ? 'is-active' : ''}`}
                    onClick={() => handleTabChange(tab.id)}
                  >
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId={`article-tab-${section.id}`}
                        className="split-articles__tab-line"
                        transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="split-articles__grid" aria-live="polite" aria-busy={loading}>
            {loading
              ? Array.from({ length: PAGE_SIZE }).map((_, index) => <ArticleSkeleton key={`skeleton-${index}`} />)
              : visibleArticles.map((article, index) => (
                  <button
                    key={article.id}
                    type="button"
                    className="article-card"
                    style={{ animationDelay: `${index * 55}ms` }}
                    onClick={() => handleArticle(article)}
                  >
                    <span className="article-card__thumb">
                      <SmartImage src={article.image} alt="" className="article-card__img" fallbackLabel={article.category} />
                    </span>
                    <span className="article-card__body">
                      <span className="article-card__meta">
                        <span className="article-card__cat">{article.category}</span>
                        <span>{article.readTime}</span>
                      </span>
                      <strong className="article-card__title clamp-2">{article.title}</strong>
                      <span className="article-card__date">{article.date}</span>
                    </span>
                  </button>
                ))}
          </div>

          <div className="split-articles__foot">
            <span className="split-articles__count">
              {loading
                ? 'Loading fresh reads…'
                : `Showing ${safePage * PAGE_SIZE + 1}–${Math.min((safePage + 1) * PAGE_SIZE, activeTab.articles.length)} of ${activeTab.articles.length} articles`}
            </span>
            <div className="split-articles__pager">
              <button
                type="button"
                className="split-pager-btn"
                onClick={() => setPage((prev) => Math.max(0, prev - 1))}
                disabled={loading || safePage === 0}
                aria-label="Previous articles"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={`dot-${index}`}
                  type="button"
                  className={`split-pager-dot ${index === safePage && !loading ? 'is-active' : ''}`}
                  onClick={() => setPage(index)}
                  disabled={loading}
                  aria-label={`Go to article page ${index + 1}`}
                  aria-current={index === safePage ? 'page' : undefined}
                />
              ))}
              <button
                type="button"
                className="split-pager-btn"
                onClick={() => setPage((prev) => Math.min(totalPages - 1, prev + 1))}
                disabled={loading || safePage >= totalPages - 1}
                aria-label="Next articles"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
