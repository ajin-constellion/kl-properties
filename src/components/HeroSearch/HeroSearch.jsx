import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BedDouble,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Home,
  IndianRupee,
  KeyRound,
  LandPlot,
  MapPin,
  Mic,
  Navigation,
  Phone,
  PlusCircle,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  budgetMaxOptions,
  budgetOptions,
  cities,
  handpickedProjects,
  heroSlides,
  newlyLaunchedProjects,
  searchTabs,
  upcomingProjects,
} from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import useEscapeKey from '../../hooks/useEscapeKey';
import SmartImage from '../ui/SmartImage';
import './HeroSearch.css';

const TAB_ICONS = { Home, KeyRound, Sparkles, Building2, LandPlot, FolderKanban };

const TAB_COUNT_KEY = {
  buy: 'buy',
  rent: 'rent',
  newLaunch: 'buy',
  commercial: 'commercial',
  plots: 'plots',
  projects: 'buy',
};

const TAB_NOUN = {
  buy: 'Properties to buy',
  rent: 'Rental homes',
  newLaunch: 'New launch projects',
  commercial: 'Commercial spaces',
  plots: 'Plots & land',
  projects: 'Projects',
};

const projectPool = [...newlyLaunchedProjects, ...handpickedProjects, ...upcomingProjects].map((project) => ({
  name: project.name,
  location: project.location,
}));

/* ------------------------------------------------------------------ */
/*  Deterministic decorative RERA QR code (pure SVG)                    */
/* ------------------------------------------------------------------ */
const QR_SIZE = 21;
const QR_FINDERS = [
  [0, 0],
  [QR_SIZE - 7, 0],
  [0, QR_SIZE - 7],
];

const qrCells = [];
for (let r = 0; r < QR_SIZE; r += 1) {
  for (let c = 0; c < QR_SIZE; c += 1) {
    const inFinder = QR_FINDERS.some(([fr, fc]) => r >= fr && r < fr + 7 && c >= fc && c < fc + 7);
    if (inFinder) continue;
    const value = (r * 7 + c * 13 + ((r * c) % 5) * 3 + (r ^ c) + ((r + c) % 3)) % 5;
    if (value === 0 || value === 2) qrCells.push([r, c]);
  }
}

function QrSvg() {
  return (
    <svg viewBox="-2 -2 25 25" role="img" aria-label="RERA QR code" shapeRendering="crispEdges">
      <rect x="-2" y="-2" width="25" height="25" fill="#ffffff" />
      <g fill="#041533">
        {qrCells.map(([r, c]) => (
          <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" />
        ))}
        {QR_FINDERS.map(([r, c]) => (
          <g key={`f-${r}-${c}`}>
            <rect x={c} y={r} width="7" height="7" />
            <rect x={c + 1} y={r + 1} width="5" height="5" fill="#ffffff" />
            <rect x={c + 2} y={r + 2} width="3" height="3" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export default function HeroSearch() {
  const { openModal, openSearch, showToast, selectedCity, setSelectedCity, user } = useApp();

  /* ---------- Hero carousel ---------- */
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = heroSlides[slide];
  const totalSlides = heroSlides.length;

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setSlide((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, slide, totalSlides]);

  const goPrevSlide = () => setSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const goNextSlide = () => setSlide((prev) => (prev + 1) % totalSlides);

  /* ---------- Search state ---------- */
  const [tabId, setTabId] = useState('buy');
  const tab = searchTabs.find((item) => item.id === tabId) || searchTabs[0];

  const [dropdownValues, setDropdownValues] = useState({});
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openFilter, setOpenFilter] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [budgetMin, setBudgetMin] = useState('No min');
  const [budgetMax, setBudgetMax] = useState('No max');
  const [bed, setBed] = useState('Any');
  const [status, setStatus] = useState('Any');
  const [postedBy, setPostedBy] = useState('Any');

  const [location, setLocation] = useState('');
  const [locFocused, setLocFocused] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [shaking, setShaking] = useState(false);

  const boxRef = useRef(null);
  const shakeTimer = useRef(null);

  useEffect(
    () => () => {
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
    },
    [],
  );

  /* rotating placeholder text */
  useEffect(() => {
    if (location) return undefined;
    const timer = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % tab.placeholders.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [location, tab.placeholders.length, tabId]);

  /* close filter drawer / popovers when clicking outside the search box */
  useEffect(() => {
    if (!drawerOpen && !openFilter && !openMenu) return undefined;
    const onPointerDown = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) {
        setDrawerOpen(false);
        setOpenFilter(null);
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [drawerOpen, openFilter, openMenu]);

  const closeSearchPopovers = useCallback(() => {
    setDrawerOpen(false);
    setOpenFilter(null);
    setOpenMenu(null);
    setLocFocused(false);
  }, []);

  useEscapeKey(closeSearchPopovers, drawerOpen || Boolean(openFilter) || Boolean(openMenu));

  /* ---------- Suggestions ---------- */
  const suggestions = useMemo(() => {
    const query = location.trim().toLowerCase();
    const countKey = TAB_COUNT_KEY[tab.id] || 'buy';
    const noun = TAB_NOUN[tab.id] || 'Properties';
    const results = [];

    if (query) {
      projectPool.forEach((project) => {
        if (
          results.length < 7 &&
          (project.name.toLowerCase().includes(query) || project.location.toLowerCase().includes(query))
        ) {
          results.push({
            key: `project-${project.name}`,
            label: project.name,
            sub: `Project · ${project.location}`,
            meta: 'View project',
            value: project.name,
            type: 'project',
          });
        }
      });
    }

    cities.forEach((city) => {
      if (!query || city.name.toLowerCase().includes(query)) {
        results.push({
          key: `city-${city.id}`,
          label: city.name,
          sub: `${noun} · ${city.counts[countKey]}`,
          meta: city.total,
          value: city.name,
          cityName: city.name,
          type: 'city',
        });
      }
      if (query) {
        city.localities.forEach((locality) => {
          if (locality.toLowerCase().includes(query)) {
            results.push({
              key: `loc-${city.id}-${locality}`,
              label: locality,
              sub: `Locality · ${city.name}`,
              meta: city.counts[countKey],
              value: `${locality}, ${city.name}`,
              cityName: city.name,
              type: 'locality',
            });
          }
        });
      }
    });

    return results.slice(0, 7);
  }, [location, tab.id]);

  /* ---------- Handlers ---------- */
  const triggerShake = () => {
    setShaking(false);
    window.requestAnimationFrame(() => setShaking(true));
    if (shakeTimer.current) clearTimeout(shakeTimer.current);
    shakeTimer.current = setTimeout(() => setShaking(false), 520);
  };

  const hasActiveFilters =
    selectedTypes.length > 0 ||
    budgetMin !== 'No min' ||
    budgetMax !== 'No max' ||
    bed !== 'Any' ||
    status !== 'Any' ||
    postedBy !== 'Any';

  const handleTabChange = (nextId) => {
    if (nextId === tabId) return;
    setTabId(nextId);
    setSelectedTypes([]);
    setBudgetMin('No min');
    setBudgetMax('No max');
    setBed('Any');
    setStatus('Any');
    setPostedBy('Any');
    setOpenFilter(null);
    setOpenMenu(null);
    setDrawerOpen(false);
    setPlaceholderIdx(0);
  };

  const toggleType = (type) => {
    setSelectedTypes((prev) => (prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]));
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setBudgetMin('No min');
    setBudgetMax('No max');
    setBed('Any');
    setStatus('Any');
    setPostedBy('Any');
    setOpenFilter(null);
    showToast('All filters cleared', 'info');
  };

  const runSearch = (override) => {
    const query = (typeof override === 'string' ? override : location).trim();
    const fallback = selectedCity !== 'All Kerala' ? selectedCity : '';
    const finalQuery = query || fallback;

    if (!finalQuery) {
      triggerShake();
      showToast('Please enter a locality, project or city to search.', 'error');
      return;
    }

    const summary = [tab.label, TAB_NOUN[tab.id] || 'Properties'];
    if (selectedTypes.length > 0) {
      summary.push(selectedTypes.length <= 2 ? selectedTypes.join(', ') : `${selectedTypes.length} property types`);
    }
    if (budgetMin !== 'No min' || budgetMax !== 'No max') {
      const min = budgetMin === 'No min' ? 'Any' : budgetMin;
      const max = budgetMax === 'No max' ? 'Any' : budgetMax;
      summary.push(`Budget: ${min} – ${max}`);
    }
    if (bed !== 'Any') summary.push(`${tab.bedLabel}: ${bed}`);
    if (status !== 'Any') summary.push(status);
    if (postedBy !== 'Any') summary.push(`Posted by ${postedBy}`);

    setLocFocused(false);
    setOpenFilter(null);
    openSearch(`${tab.label}: ${finalQuery}`, { summary, source: 'hero' });
  };

  const handleVoiceResult = (query) => {
    setLocation(query);
    runSearch(query);
  };

  const openVoice = () => {
    openModal('voice', { onResult: handleVoiceResult });
  };

  const handleNearMe = () => {
    const baseName = selectedCity !== 'All Kerala' ? selectedCity : 'Kochi';
    const city = cities.find((item) => item.name === baseName) || cities[0];
    const nearest = city.localities[0];
    setLocation(`${nearest}, ${city.name}`);
    setSelectedCity(city.name);
    setLocFocused(false);
    showToast(`Location set to ${nearest}, ${city.name} — near you`, 'info');
  };

  const handlePostProperty = () => {
    if (!user) {
      openModal('login', { intent: 'post-property' });
    } else {
      showToast('Opening the property listing form…', 'info');
    }
  };

  const handleSuggestion = (item) => {
    setLocation(item.value);
    if (item.cityName) setSelectedCity(item.cityName);
    setLocFocused(false);
  };

  const toggleDrawer = () => {
    setDrawerOpen((prev) => !prev);
    setOpenFilter(null);
    setOpenMenu(null);
  };

  const toggleMenu = (id) => {
    setOpenMenu((prev) => (prev === id ? null : id));
    setOpenFilter(null);
  };

  const applyFilters = () => {
    setDrawerOpen(false);
    setOpenFilter(null);
    runSearch();
  };

  /* budget pill label */
  const budgetLabel = (() => {
    if (budgetMin === 'No min' && budgetMax === 'No max') return 'Budget';
    if (budgetMin === 'No min') return `Up to ${budgetMax}`;
    if (budgetMax === 'No max') return `${budgetMin}+`;
    return `${budgetMin} – ${budgetMax}`;
  })();

  const pillFilters = [
    {
      key: 'budget',
      icon: IndianRupee,
      label: budgetLabel,
      active: budgetMin !== 'No min' || budgetMax !== 'No max',
      title: tab.budgetKey === 'rent' ? 'Monthly Budget' : 'Budget',
    },
    {
      key: 'bed',
      icon: BedDouble,
      label: bed === 'Any' ? tab.bedLabel : `${tab.bedLabel}: ${bed}`,
      active: bed !== 'Any',
      title: tab.bedLabel,
    },
    {
      key: 'status',
      icon: Building2,
      label: status === 'Any' ? tab.statusLabel : status,
      active: status !== 'Any',
      title: tab.statusLabel,
    },
    {
      key: 'posted',
      icon: User,
      label: postedBy === 'Any' ? 'Posted By' : `Posted by ${postedBy}`,
      active: postedBy !== 'Any',
      title: 'Posted By',
    },
  ];

  const activeFilter = pillFilters.find((pill) => pill.key === openFilter) || null;

  const renderPopoverBody = () => {
    if (openFilter === 'budget') {
      return (
        <>
          <div className="hs-pop__title">Budget range</div>
          <div className="hs-budget__row">
            <label className="hs-budget__field">
              <span>Min</span>
              <span className="hs-select">
                <select value={budgetMin} onChange={(event) => setBudgetMin(event.target.value)} aria-label="Minimum budget">
                  {budgetOptions[tab.budgetKey].map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} aria-hidden="true" />
              </span>
            </label>
            <label className="hs-budget__field">
              <span>Max</span>
              <span className="hs-select">
                <select value={budgetMax} onChange={(event) => setBudgetMax(event.target.value)} aria-label="Maximum budget">
                  {budgetMaxOptions[tab.budgetKey].map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} aria-hidden="true" />
              </span>
            </label>
          </div>
          <button type="button" className="btn btn-primary btn-sm btn-block hs-budget__done" onClick={() => setOpenFilter(null)}>
            Done
          </button>
        </>
      );
    }

    let options = [];
    let value = 'Any';
    let onSelect = () => {};
    if (openFilter === 'bed') {
      options = tab.bedOptions;
      value = bed;
      onSelect = (next) => {
        setBed(next);
        setOpenFilter(null);
      };
    } else if (openFilter === 'status') {
      options = tab.statusOptions;
      value = status;
      onSelect = (next) => {
        setStatus(next);
        setOpenFilter(null);
      };
    } else if (openFilter === 'posted') {
      options = tab.postedBy;
      value = postedBy;
      onSelect = (next) => {
        setPostedBy(next);
        setOpenFilter(null);
      };
    }

    return (
      <>
        <div className="hs-pop__title">{activeFilter ? activeFilter.title : ''}</div>
        <div className="hs-pop__chips">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              className={`hs-opt ${value === option ? 'is-active' : ''}`}
              onClick={() => onSelect(option)}
            >
              {option}
              {value === option && <Check size={13} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </>
    );
  };

  const renderDropdownLabel = (dropdown) => {
    if (dropdown.action === 'drawer') {
      if (selectedTypes.length === 0) return dropdown.label;
      if (selectedTypes.length === 1) return selectedTypes[0];
      return `${selectedTypes.length} Selected`;
    }
    return dropdownValues[`${tab.id}:${dropdown.id}`] || dropdown.label;
  };

  const currentPlaceholder = tab.placeholders[placeholderIdx % tab.placeholders.length];

  return (
    <section className="hero" id="top" aria-label="Featured projects and property search">
      {/* ---------------- Hero banner carousel ---------------- */}
      <div className="hero__stage" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <AnimatePresence initial={false}>
          <motion.div
            key={current.id}
            className="hero__slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <SmartImage
              src={current.image}
              alt={current.imageAlt}
              className="hero__bg"
              imgClassName="hero__img"
              eager
              fallbackLabel={current.project}
            />
          </motion.div>
        </AnimatePresence>
        <div className="hero__scrim" aria-hidden="true" />

        <div className="hero__content container">
          <div className="hero__copy-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="hero__copy"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="hero__badges">
                  <span className="hero__dev">
                    <span className="hero__dev-mark" aria-hidden="true">
                      {current.developer.charAt(0)}
                    </span>
                    {current.developer}
                  </span>
                  <span className="hero__badge">{current.badge}</span>
                </div>
                <p className="hero__eyebrow">
                  {current.tag} <span aria-hidden="true">•</span> {current.location}
                </p>
                <h1 className="hero__title">{current.project}</h1>
                <p className="hero__headline">{current.headline}</p>
                <div className="hero__meta">
                  <span className="hero__meta-item">
                    <Home size={15} aria-hidden="true" /> {current.config}
                  </span>
                  <span className="hero__meta-price">{current.price}</span>
                </div>
                <div className="hero__actions">
                  <button type="button" className="btn btn-primary btn-lg hero__cta" onClick={() => openSearch(current.query, { summary: ['Featured project', current.developer, current.location] })}>
                    Explore Now <ArrowRight size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="btn btn-lg hero__ghost"
                    onClick={() =>
                      openModal('contact', {
                        project: {
                          id: current.id,
                          name: current.project,
                          developer: current.developer,
                          location: current.location,
                          price: current.price,
                          rera: current.rera,
                          image: current.image,
                          phone: '+91 98470 41280',
                        },
                      })
                    }
                  >
                    <Phone size={17} aria-hidden="true" /> Enquire
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RERA QR card */}
          <AnimatePresence mode="wait">
            <motion.aside
              key={`rera-${current.id}`}
              className="hero__rera"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              aria-label="RERA registration details"
            >
              <div className="hero__qr">
                <QrSvg />
              </div>
              <div className="hero__rera-info">
                <span className="hero__rera-label">
                  <BadgeCheck size={15} aria-hidden="true" /> RERA Registered
                </span>
                <strong className="hero__rera-code">{current.rera}</strong>
                <small>Scan to verify project details</small>
              </div>
            </motion.aside>
          </AnimatePresence>

          {/* Slide dots */}
          <div className="hero__dots" role="tablist" aria-label="Featured projects">
            {heroSlides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === slide}
                aria-label={`Show ${item.project}`}
                className={`hero__dot ${index === slide ? 'is-active' : ''}`}
                onClick={() => setSlide(index)}
              />
            ))}
          </div>
        </div>

        <button type="button" className="hero__nav hero__nav--prev" onClick={goPrevSlide} aria-label="Previous featured project">
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button type="button" className="hero__nav hero__nav--next" onClick={goNextSlide} aria-label="Next featured project">
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      {/* ---------------- Floating search box ---------------- */}
      <div className="hero-search">
        <div className="container">
          <div className="hs-box" ref={boxRef}>
            {/* Tab bar */}
            <div className="hs-tabs" role="tablist" aria-label="Search category">
              {searchTabs.map((item) => {
                const Icon = TAB_ICONS[item.icon] || Home;
                const active = item.id === tabId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`hs-tab ${active ? 'is-active' : ''}`}
                    onClick={() => handleTabChange(item.id)}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{item.label}</span>
                    {item.dot && <span className="hs-tab__dot" aria-hidden="true" />}
                    {active && (
                      <motion.span
                        layoutId="hs-tab-underline"
                        className="hs-tab__line"
                        transition={{ type: 'spring', stiffness: 540, damping: 40 }}
                      />
                    )}
                  </button>
                );
              })}
              <span className="hs-tabs__divider" aria-hidden="true" />
              <button type="button" className="hs-tab hs-tab--post" onClick={handlePostProperty}>
                <PlusCircle size={17} aria-hidden="true" />
                <span>Post Property</span>
                <span className="badge badge--free">FREE</span>
              </button>
            </div>

            {/* Search row */}
            <div className="hs-row">
              {tab.dropdowns.map((dropdown) => {
                const isDrawer = dropdown.action === 'drawer';
                const expanded = isDrawer ? drawerOpen : openMenu === dropdown.id;
                const label = renderDropdownLabel(dropdown);
                return (
                  <div className={`hs-dd ${expanded ? 'is-open' : ''}`} key={`${tab.id}-${dropdown.id}`}>
                    <button
                      type="button"
                      className="hs-dd__btn"
                      onClick={() => (isDrawer ? toggleDrawer() : toggleMenu(dropdown.id))}
                      aria-expanded={expanded}
                      aria-haspopup="listbox"
                    >
                      <span className="hs-dd__label">{label}</span>
                      <ChevronDown size={16} className="hs-dd__caret" aria-hidden="true" />
                    </button>
                    {!isDrawer && openMenu === dropdown.id && (
                      <ul className="hs-dd__menu animate-dropdown" role="listbox" aria-label={dropdown.label}>
                        {dropdown.options.map((option) => {
                          const selected = (dropdownValues[`${tab.id}:${dropdown.id}`] || dropdown.label) === option;
                          return (
                            <li key={option}>
                              <button
                                type="button"
                                role="option"
                                aria-selected={selected}
                                className={selected ? 'is-selected' : ''}
                                onClick={() => {
                                  setDropdownValues((prev) => ({ ...prev, [`${tab.id}:${dropdown.id}`]: option }));
                                  setOpenMenu(null);
                                }}
                              >
                                <span>{option}</span>
                                {selected && <Check size={15} aria-hidden="true" />}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}

              {/* Location input + autocomplete */}
              <div
                className={`hs-loc ${locFocused ? 'is-focused' : ''} ${shaking ? 'is-shaking' : ''}`}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setLocFocused(false);
                }}
              >
                <MapPin size={18} className="hs-loc__icon" aria-hidden="true" />
                <input
                  type="text"
                  className="hs-loc__input"
                  value={location}
                  onChange={(event) => {
                    setLocation(event.target.value);
                    setLocFocused(true);
                  }}
                  onFocus={() => setLocFocused(true)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      runSearch();
                    }
                  }}
                  aria-label="Enter locality, project or city"
                  autoComplete="off"
                  spellCheck="false"
                />
                {!location && (
                  <span className="hs-loc__placeholder" aria-hidden="true">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={`${tabId}-${placeholderIdx % tab.placeholders.length}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                      >
                        {currentPlaceholder}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                )}
                {location && (
                  <button
                    type="button"
                    className="hs-loc__clear"
                    onClick={() => {
                      setLocation('');
                      setLocFocused(true);
                    }}
                    aria-label="Clear location"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}

                {locFocused && suggestions.length > 0 && (
                  <ul className="hs-loc__suggest animate-dropdown" role="listbox" aria-label="Location suggestions">
                    <li className="hs-loc__suggest-head">{location.trim() ? 'Suggestions' : 'Popular cities'}</li>
                    {suggestions.map((item) => (
                      <li key={item.key}>
                        <button type="button" role="option" aria-selected="false" onMouseDown={(event) => event.preventDefault()} onClick={() => handleSuggestion(item)}>
                          <span className="hs-loc__suggest-icon" aria-hidden="true">
                            {item.type === 'project' ? <Building2 size={15} /> : item.type === 'locality' ? <MapPin size={15} /> : <Home size={15} />}
                          </span>
                          <span className="hs-loc__suggest-text">
                            <strong>{item.label}</strong>
                            <small>{item.sub}</small>
                          </span>
                          <span className="hs-loc__suggest-meta">{item.meta}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button type="button" className="hs-round" onClick={handleNearMe} aria-label="Search properties near me" title="Near Me">
                <Navigation size={18} aria-hidden="true" />
              </button>
              <button type="button" className="hs-round hs-round--voice" onClick={openVoice} aria-label="Search by voice" title="Voice search">
                <Mic size={18} aria-hidden="true" />
                <span className="hs-voice-ring" aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-primary hs-search-btn" onClick={() => runSearch()}>
                <Search size={18} aria-hidden="true" />
                <span>Search</span>
              </button>
            </div>

            {/* Expanding filter drawer */}
            <div className={`hs-drawer ${drawerOpen ? 'is-open' : ''}`} aria-hidden={!drawerOpen}>
              <div className="hs-drawer__inner">
                <div className="hs-drawer__content">
                  <div className="hs-pills" role="group" aria-label="Refine your search">
                    {pillFilters.map((pill) => {
                      const Icon = pill.icon;
                      const isOpen = openFilter === pill.key;
                      return (
                        <div className="hs-pill-wrap" key={pill.key}>
                          <button
                            type="button"
                            className={`hs-pill ${pill.active ? 'is-active' : ''} ${isOpen ? 'is-open' : ''}`}
                            onClick={() => setOpenFilter(isOpen ? null : pill.key)}
                            aria-expanded={isOpen}
                            aria-haspopup="dialog"
                            tabIndex={drawerOpen ? 0 : -1}
                          >
                            <Icon size={15} aria-hidden="true" />
                            <span>{pill.label}</span>
                            <ChevronDown size={14} className="hs-pill__caret" aria-hidden="true" />
                          </button>
                          {isOpen && (
                            <div className={`hs-pop hs-pop--${pill.key} animate-dropdown`} role="dialog" aria-label={pill.title}>
                              {renderPopoverBody()}
                            </div>
                          )}
                        </div>
                      );
                    })}
                    <span className="hs-pills__hint">
                      <Sparkles size={14} aria-hidden="true" /> Narrow down by budget, configuration and more
                    </span>
                  </div>

                  <div className="hs-types">
                    <div className="hs-types__head">
                      <span className="hs-types__title">{tab.filterLabel}</span>
                      <span className="hs-types__hint">{tab.filterHint}</span>
                    </div>
                    <div className="hs-types__grid">
                      {tab.filterTypes.map((type) => (
                        <label className="hs-check" key={type}>
                          <input
                            type="checkbox"
                            checked={selectedTypes.includes(type)}
                            onChange={() => toggleType(type)}
                            tabIndex={drawerOpen ? 0 : -1}
                          />
                          <span className="hs-check__box" aria-hidden="true">
                            <Check size={13} />
                          </span>
                          <span className="hs-check__text">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="hs-drawer__bottom">
                    <p className="hs-switch">
                      {tab.switchText}{' '}
                      <button type="button" onClick={() => handleTabChange(tab.switchTo)} tabIndex={drawerOpen ? 0 : -1}>
                        {tab.switchCta} <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </p>
                    <div className="hs-drawer__actions">
                      {hasActiveFilters && (
                        <button type="button" className="btn btn-ghost btn-sm hs-clear" onClick={clearFilters} tabIndex={drawerOpen ? 0 : -1}>
                          Clear all
                        </button>
                      )}
                      <button type="button" className="btn btn-primary btn-sm hs-apply" onClick={applyFilters} tabIndex={drawerOpen ? 0 : -1}>
                        Apply Filters <ArrowRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
