import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { quickLinks } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import './QuickLinks.css';

const VISIBLE_GROUPS = 3;

export default function QuickLinks() {
  const { openSearch } = useApp();
  const [tabId, setTabId] = useState(quickLinks[0].id);
  const [expanded, setExpanded] = useState(false);

  const tab = quickLinks.find((item) => item.id === tabId) || quickLinks[0];
  const hiddenCount = Math.max(0, tab.groups.length - VISIBLE_GROUPS);
  const shownGroups = expanded ? tab.groups : tab.groups.slice(0, VISIBLE_GROUPS);

  const handleTab = (nextId) => {
    if (nextId === tabId) return;
    setTabId(nextId);
    setExpanded(false);
  };

  return (
    <section className="section ql" aria-labelledby="ql-title">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Browse by category</span>
            <h2 className="section-heading" id="ql-title">
              Real estate quick links
            </h2>
            <p className="section-sub">Handy shortcuts to popular searches, top localities, budget homes and owner services.</p>
          </div>
        </div>

        <div className="ql__box">
          <div className="ql__tabs" role="tablist" aria-label="Quick links categories">
            {quickLinks.map((item) => {
              const active = item.id === tabId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ql__tab ${active ? 'is-active' : ''}`}
                  onClick={() => handleTab(item.id)}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="ql-tab-underline"
                      className="ql__tab-line"
                      transition={{ type: 'spring', stiffness: 520, damping: 40 }}
                    />
                  )}
                </button>
              );
            })}
            <span className="ql__tabs-note">Updated weekly</span>
          </div>

          <div className="ql__groups" key={`${tab.id}-${expanded ? 'all' : 'first'}`}>
            {shownGroups.map((group) => (
              <div className="ql-group" key={group.title}>
                <h3 className="ql-group__title">{group.title}</h3>
                <ul className="ql-group__list">
                  {group.links.map((link) => (
                    <li key={link}>
                      <button type="button" className="ql-link" onClick={() => openSearch(link)}>
                        <span>{link}</span>
                        <ChevronRight size={13} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {hiddenCount > 0 && (
            <div className="ql__more-wrap">
              <button
                type="button"
                className="btn btn-outline btn-sm ql__more"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
              >
                {expanded ? 'Show Less' : `View ${hiddenCount} More`}
                <ChevronDown size={16} className={expanded ? 'is-up' : ''} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
