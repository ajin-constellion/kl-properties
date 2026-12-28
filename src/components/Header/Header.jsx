import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronRight,
  FileText,
  FolderKanban,
  Headset,
  Heart,
  HelpCircle,
  Home,
  KeyRound,
  LandPlot,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  Navigation,
  Phone,
  PlusCircle,
  Search,
  Sparkles,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import { cities, cityTabs, drawerMenus, megaMenus, searchTabs } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';
import useEscapeKey from '../../hooks/useEscapeKey';
import './Header.css';

const ICONS = { Home, KeyRound, Sparkles, Building2, LandPlot, FolderKanban, TrendingUp };

const CITY_TYPE_OPTIONS = {
  buy: ['Residential', 'Apartment', 'Independent House / Villa', 'Builder Floor', 'Plot / Land'],
  rent: ['Residential', 'Apartment', 'Independent House / Villa', 'Builder Floor', 'PG / Co-living'],
  plots: ['Residential Plot', 'Commercial Plot', 'Agricultural Land', 'Farm Land', 'Industrial Land'],
  pg: ['PG / Hostel', 'Co-living', 'Women-only PG', 'Student Housing', 'Working Professionals'],
};

const COMPACT_MODES = searchTabs.map((tab) => tab.label);

export default function Header() {
  const {
    openModal,
    openSearch,
    showToast,
    user,
    logout,
    shortlist,
    selectedCity,
    setSelectedCity,
  } = useApp();

  /* ---------- scroll state ---------- */
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 340;
      setScrolled(next);
      if (next) {
        setActiveMenu(null);
        setSupportOpen(false);
        setProfileOpen(false);
        setModeOpen(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ---------- popover state ---------- */
  const [activeMenu, setActiveMenu] = useState(null);
  const [supportOpen, setSupportOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [modeOpen, setModeOpen] = useState(false);
  const [compactMode, setCompactMode] = useState('Buy');
  const [compactQuery, setCompactQuery] = useState('');

  const menuTimer = useRef(null);
  const supportRef = useRef(null);
  const profileRef = useRef(null);
  const modeRef = useRef(null);

  const openMenu = useCallback((id) => {
    if (menuTimer.current) clearTimeout(menuTimer.current);
    setActiveMenu(id);
  }, []);

  const scheduleCloseMenu = useCallback(() => {
    if (menuTimer.current) clearTimeout(menuTimer.current);
    menuTimer.current = setTimeout(() => setActiveMenu(null), 150);
  }, []);

  useEffect(
    () => () => {
      if (menuTimer.current) clearTimeout(menuTimer.current);
    },
    [],
  );

  /* ---------- city popover state ---------- */
  const [cityOpen, setCityOpen] = useState(false);
  const [cityTab, setCityTab] = useState('buy');
  const [cityPropertyType, setCityPropertyType] = useState(CITY_TYPE_OPTIONS.buy[0]);
  const [cityQuery, setCityQuery] = useState('');
  const [citySuggestOpen, setCitySuggestOpen] = useState(false);

  /* ---------- drawer state ---------- */
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerAccordion, setDrawerAccordion] = useState('buy');

  const activeCityTab = cityTabs.find((tab) => tab.id === cityTab) || cityTabs[0];

  useLockBodyScroll(cityOpen || drawerOpen);

  /* ---------- close transient UI on Escape ---------- */
  const closeTransient = useCallback(() => {
    setActiveMenu(null);
    setCityOpen(false);
    setCitySuggestOpen(false);
    setDrawerOpen(false);
    setSupportOpen(false);
    setProfileOpen(false);
    setModeOpen(false);
  }, []);

  useEscapeKey(closeTransient, cityOpen || drawerOpen || supportOpen || profileOpen || modeOpen || Boolean(activeMenu));

  /* ---------- outside clicks for small dropdowns ---------- */
  useEffect(() => {
    if (!supportOpen && !profileOpen && !modeOpen) return undefined;
    const onPointerDown = (event) => {
      if (supportOpen && supportRef.current && !supportRef.current.contains(event.target)) {
        setSupportOpen(false);
      }
      if (profileOpen && profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
      if (modeOpen && modeRef.current && !modeRef.current.contains(event.target)) {
        setModeOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [supportOpen, profileOpen, modeOpen]);

  /* ---------- city tab changes reset property type ---------- */
  useEffect(() => {
    setCityPropertyType(CITY_TYPE_OPTIONS[cityTab][0]);
    setCitySuggestOpen(false);
  }, [cityTab]);

  const citySuggestions = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    const results = [];
    cities.forEach((city) => {
      if (!q || city.name.toLowerCase().includes(q)) {
        results.push({
          key: city.id,
          label: city.name,
          meta: `${activeCityTab.verb} · ${city.counts[activeCityTab.countKey]}`,
          value: city.name,
          isLocality: false,
        });
      }
      if (q) {
        city.localities.forEach((locality) => {
          if (locality.toLowerCase().includes(q)) {
            results.push({
              key: `${city.id}-${locality}`,
              label: locality,
              meta: `Locality · ${city.name}`,
              value: `${locality}, ${city.name}`,
              isLocality: true,
            });
          }
        });
      }
    });
    return results.slice(0, 6);
  }, [cityQuery, activeCityTab]);

  /* ---------- handlers ---------- */
  const goSearch = useCallback(
    (query) => {
      setActiveMenu(null);
      setSupportOpen(false);
      setProfileOpen(false);
      setCityOpen(false);
      setDrawerOpen(false);
      openSearch(query);
    },
    [openSearch],
  );

  const handleVoiceResult = useCallback(
    (query) => {
      openSearch(query);
    },
    [openSearch],
  );

  const openVoice = () => {
    openModal('voice', { onResult: handleVoiceResult });
  };

  const handleNearMe = () => {
    const city = selectedCity === 'All Kerala' ? 'Kochi' : selectedCity;
    setCompactQuery('');
    openSearch(`Properties near me in ${city}`);
    showToast(`Showing verified properties near you in ${city}`, 'info');
  };

  const handlePostProperty = () => {
    setProfileOpen(false);
    setDrawerOpen(false);
    if (!user) {
      openModal('login', { intent: 'post-property' });
    } else {
      showToast('Opening the property listing form…', 'info');
    }
  };

  const toggleCity = () => {
    setCityOpen((prev) => !prev);
    setCitySuggestOpen(false);
    setActiveMenu(null);
    setSupportOpen(false);
    setProfileOpen(false);
  };

  const openDrawer = () => {
    setDrawerOpen(true);
    setCityOpen(false);
    setActiveMenu(null);
    setSupportOpen(false);
    setProfileOpen(false);
  };

  const handleCityExplore = () => {
    const value = cityQuery.trim();
    if (!value) {
      showToast('Please enter a city or locality to explore.', 'error');
      return;
    }
    setSelectedCity(value);
    setCityOpen(false);
    setCityQuery('');
    goSearch(`${cityPropertyType} · ${activeCityTab.verb} in ${value}`);
  };

  const handleCityChip = (city) => {
    setSelectedCity(city.name);
    setCityOpen(false);
    setCityQuery('');
    goSearch(`${activeCityTab.verb} in ${city.name}`);
  };

  const handleCityQuickLink = (link) => {
    setCityOpen(false);
    setCityQuery('');
    if (link === 'For NRI (Gulf & Global)') {
      setSelectedCity('All Kerala');
      goSearch('NRI properties in Kerala · Gulf & Global');
      return;
    }
    if (link === 'All Kerala') {
      setSelectedCity('All Kerala');
      goSearch('All properties in Kerala');
      return;
    }
    const cityName = link === 'Trivandrum' ? 'Thiruvananthapuram' : link;
    setSelectedCity(cityName);
    goSearch(`${activeCityTab.verb} in ${cityName}`);
  };

  const submitCompact = (event) => {
    event.preventDefault();
    const value = compactQuery.trim();
    if (!value) {
      showToast('Please enter a locality, project or city to search.', 'error');
      return;
    }
    setModeOpen(false);
    goSearch(`${compactMode} · ${value}`);
  };

  const openProfile = () => {
    setProfileOpen((prev) => !prev);
    setSupportOpen(false);
    setModeOpen(false);
  };

  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const solid = scrolled || cityOpen || drawerOpen;
  const activeMega = !scrolled ? megaMenus.find((menu) => menu.id === activeMenu) : null;

  return (
    <header className={`hdr ${solid ? 'is-solid' : ''} ${scrolled ? 'is-scrolled' : ''} ${activeMega ? 'has-mega' : ''}`}>
      <div className="hdr__bar">
        <div className="hdr__inner container">
          {/* Logo */}
          <a className="hdr__logo" href="#top" onClick={scrollToTop} aria-label="KL Properties — go to top">
            <span className="hdr__logo-mark" aria-hidden="true">KL</span>
            <span className="hdr__logo-text">Properties</span>
          </a>

          {/* City selector trigger */}
          <button
            type="button"
            className={`hdr__city-btn ${cityOpen ? 'is-active' : ''}`}
            onClick={toggleCity}
            aria-expanded={cityOpen}
            aria-haspopup="dialog"
            aria-label={`Selected city: ${selectedCity}. Change city`}
          >
            <MapPin size={15} />
            <span className="hdr__city-label">{selectedCity === 'All Kerala' ? 'All Kerala' : selectedCity}</span>
            <ChevronDown size={14} className="hdr__city-caret" />
          </button>

          {/* Primary navigation */}
          <nav className="hdr__nav" aria-label="Primary navigation">
            <ul>
              {megaMenus.map((menu) => {
                const isOpen = activeMenu === menu.id;
                return (
                  <li
                    key={menu.id}
                    className={`hdr__nav-item ${isOpen ? 'is-open' : ''}`}
                    onMouseEnter={() => openMenu(menu.id)}
                    onMouseLeave={scheduleCloseMenu}
                  >
                    <button
                      type="button"
                      className="hdr__nav-link"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => {
                        setCityOpen(false);
                        setActiveMenu(isOpen ? null : menu.id);
                      }}
                      onFocus={() => openMenu(menu.id)}
                    >
                      {menu.label}
                      {menu.badge && <span className="badge badge--new hdr__nav-badge">{menu.badge}</span>}
                      <ChevronDown size={13} className="hdr__nav-caret" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Compact inline search pill (appears once scrolled) */}
          <div className="hdr__pill-wrap">
            <form className="hdr-pill" role="search" onSubmit={submitCompact} aria-label="Compact property search">
              <div className="hdr-pill__mode" ref={modeRef}>
                <button
                  type="button"
                  className="hdr-pill__mode-btn"
                  onClick={() => setModeOpen((prev) => !prev)}
                  aria-expanded={modeOpen}
                  aria-haspopup="listbox"
                >
                  {compactMode}
                  <ChevronDown size={13} aria-hidden="true" />
                </button>
                {modeOpen && (
                  <ul className="hdr-pill__modes animate-dropdown" role="listbox" aria-label="Search category">
                    {COMPACT_MODES.map((mode) => (
                      <li key={mode}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={compactMode === mode}
                          className={compactMode === mode ? 'is-selected' : ''}
                          onClick={() => {
                            setCompactMode(mode);
                            setModeOpen(false);
                          }}
                        >
                          {mode}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <span className="hdr-pill__sep" aria-hidden="true" />
              <input
                type="text"
                className="hdr-pill__input"
                value={compactQuery}
                onChange={(event) => setCompactQuery(event.target.value)}
                placeholder="Enter Locality, Project or City"
                aria-label="Enter locality, project or city"
              />
              <button type="button" className="hdr-pill__near" onClick={handleNearMe} title="Properties near me">
                <Navigation size={13} aria-hidden="true" />
                <span>Near Me</span>
              </button>
              <span className="hdr-pill__sep hdr-pill__sep--short" aria-hidden="true" />
              <button type="button" className="hdr-pill__mic" onClick={openVoice} aria-label="Search by voice" title="Voice search">
                <Mic size={16} aria-hidden="true" />
              </button>
              <button type="submit" className="btn btn-primary btn-sm hdr-pill__submit">
                <Search size={15} aria-hidden="true" />
                <span>Search</span>
              </button>
            </form>
          </div>

          {/* Right actions */}
          <div className="hdr__right">
            <button type="button" className="hdr__post" onClick={handlePostProperty}>
              <PlusCircle size={15} aria-hidden="true" />
              <span className="hdr__post-text">Post property</span>
              <span className="badge badge--free">FREE</span>
            </button>

            <div className="hdr__drop hdr__drop--support" ref={supportRef}>
              <button
                type="button"
                className="hdr__iconbtn wiggle-hover"
                onClick={() => {
                  setSupportOpen((prev) => !prev);
                  setProfileOpen(false);
                  setModeOpen(false);
                }}
                aria-label="Customer support"
                aria-expanded={supportOpen}
                aria-haspopup="menu"
              >
                <Headset size={20} aria-hidden="true" />
              </button>
              {supportOpen && (
                <div className="hdr-menu animate-dropdown hdr-menu--support" role="menu" aria-label="Customer support options">
                  <div className="hdr-menu__head">
                    <strong>Need help?</strong>
                    <span>We’re here for you, every day</span>
                  </div>
                  <a className="hdr-menu__item" href="tel:18004155055" role="menuitem">
                    <Phone size={16} aria-hidden="true" />
                    <span>
                      <strong>1800 41 55055</strong>
                      <small>Toll-free · Mon–Sat, 9 AM – 7 PM</small>
                    </span>
                  </a>
                  <button
                    type="button"
                    className="hdr-menu__item"
                    role="menuitem"
                    onClick={() => {
                      setSupportOpen(false);
                      showToast('Connecting you to a support executive…', 'info');
                    }}
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>
                      <strong>Chat with us</strong>
                      <small>Average reply time under 2 min</small>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="hdr-menu__item"
                    role="menuitem"
                    onClick={() => {
                      setSupportOpen(false);
                      goSearch('Help Centre');
                    }}
                  >
                    <HelpCircle size={16} aria-hidden="true" />
                    <span>
                      <strong>Help Centre</strong>
                      <small>FAQs, guides and policies</small>
                    </span>
                  </button>
                  <a className="hdr-menu__item" href="mailto:support@klproperties.com" role="menuitem">
                    <Mail size={16} aria-hidden="true" />
                    <span>
                      <strong>Email us</strong>
                      <small>support@klproperties.com</small>
                    </span>
                  </a>
                </div>
              )}
            </div>

            <div className="hdr__drop" ref={profileRef}>
              <button
                type="button"
                className="hdr__user"
                onClick={openProfile}
                aria-label={user ? `Account: ${user.name}` : 'Login or register'}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
              >
                {user ? <span className="hdr__avatar">{user.name.charAt(0).toUpperCase()}</span> : <User size={19} aria-hidden="true" />}
                {!user && <span className="hdr__reddot pulse-dot" aria-hidden="true" />}
              </button>
              {profileOpen && (
                <div className="hdr-menu animate-dropdown hdr-menu--profile" role="menu" aria-label="Account options">
                  {user ? (
                    <div className="hdr-menu__user">
                      <span className="hdr__avatar hdr__avatar--lg">{user.name.charAt(0).toUpperCase()}</span>
                      <div>
                        <strong>{user.name}</strong>
                        <span>{user.phone ? `+91 ${user.phone}` : 'Signed in to KL Properties'}</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="hdr-menu__user hdr-menu__user--guest">
                        <strong>Welcome to KL Properties</strong>
                        <span>Sign in to shortlist homes, contact builders and post your property.</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-block"
                        role="menuitem"
                        onClick={() => {
                          setProfileOpen(false);
                          openModal('login');
                        }}
                      >
                        <User size={15} aria-hidden="true" /> Login / Register
                      </button>
                    </>
                  )}
                  <div className="hdr-menu__divider" />
                  <button
                    type="button"
                    className="hdr-menu__item hdr-menu__item--row"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      if (user) {
                        showToast(
                          `You have ${shortlist.length} shortlisted ${shortlist.length === 1 ? 'property' : 'properties'}.`,
                          'info',
                        );
                      } else {
                        openModal('login');
                      }
                    }}
                  >
                    <Heart size={16} aria-hidden="true" />
                    <span>Shortlisted properties</span>
                    <em>{shortlist.length}</em>
                  </button>
                  <button
                    type="button"
                    className="hdr-menu__item hdr-menu__item--row"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      goSearch('My posted properties');
                    }}
                  >
                    <FileText size={16} aria-hidden="true" />
                    <span>My posted properties</span>
                  </button>
                  <button type="button" className="hdr-menu__item hdr-menu__item--row" role="menuitem" onClick={handlePostProperty}>
                    <PlusCircle size={16} aria-hidden="true" />
                    <span>Post property</span>
                    <span className="badge badge--free">FREE</span>
                  </button>
                  <button
                    type="button"
                    className="hdr-menu__item hdr-menu__item--row"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      goSearch('Saved searches');
                    }}
                  >
                    <Search size={16} aria-hidden="true" />
                    <span>Saved searches</span>
                  </button>
                  {user && (
                    <button
                      type="button"
                      className="hdr-menu__item hdr-menu__item--row hdr-menu__item--danger"
                      role="menuitem"
                      onClick={() => {
                        setProfileOpen(false);
                        logout();
                      }}
                    >
                      <LogOut size={16} aria-hidden="true" />
                      <span>Logout</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <button type="button" className="hdr__hamburger" onClick={openDrawer} aria-label="Open menu" aria-expanded={drawerOpen}>
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Hover mega menu panel */}
      <AnimatePresence>
        {activeMega && (
          <motion.div
            key={activeMega.id}
            className="hdr-mega"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => openMenu(activeMega.id)}
            onMouseLeave={scheduleCloseMenu}
          >
            <div className="hdr-mega__inner container">
              <div className="hdr-mega__cols">
                {activeMega.columns.map((column) => (
                  <div className="hdr-mega__col" key={column.title}>
                    <h4 className="hdr-mega__col-title">{column.title}</h4>
                    <ul>
                      {column.links.map((link) => (
                        <li key={link}>
                          <button type="button" className="hdr-mega__link" onClick={() => goSearch(link)}>
                            <span>{link}</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {activeMega.spotlight && (
                <div className="hdr-mega__spot">
                  <div className="hdr-mega__spot-media">
                    <img
                      src={activeMega.spotlight.image}
                      alt={activeMega.spotlight.title}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none';
                      }}
                    />
                    <span className="badge badge--yellow hdr-mega__spot-badge">{activeMega.spotlight.badge}</span>
                  </div>
                  <div className="hdr-mega__spot-body">
                    <h4>{activeMega.spotlight.title}</h4>
                    <p>{activeMega.spotlight.text}</p>
                    <button type="button" className="hdr-mega__spot-cta" onClick={() => goSearch(activeMega.spotlight.query)}>
                      {activeMega.spotlight.cta} <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="hdr-mega__foot">
              <div className="hdr-mega__foot-inner container">
                {activeMega.footer.map((item) => (
                  <button key={item} type="button" className="hdr-mega__foot-link" onClick={() => goSearch(item)}>
                    <span className="hdr-mega__foot-dot" aria-hidden="true" />
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* City selector popover + dark overlay */}
      {cityOpen && (
        <div className="hdr-city" role="dialog" aria-modal="true" aria-label="Choose city and property type">
          <button type="button" className="hdr-city__overlay" aria-label="Close city selector" onClick={() => setCityOpen(false)} tabIndex={-1} />
          <div className="hdr-city__panel">
            <div className="container">
              <div className="hdr-city__top">
                <div className="hdr-city__tabs" role="tablist" aria-label="Property purpose">
                  {cityTabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={cityTab === tab.id}
                      className={`hdr-city__tab ${cityTab === tab.id ? 'is-active' : ''}`}
                      onClick={() => setCityTab(tab.id)}
                    >
                      {tab.label}
                      {cityTab === tab.id && (
                        <motion.span layoutId="hdr-city-tab-underline" className="hdr-city__tab-line" transition={{ type: 'spring', stiffness: 520, damping: 38 }} />
                      )}
                    </button>
                  ))}
                </div>
                <button type="button" className="icon-btn hdr-city__close" onClick={() => setCityOpen(false)} aria-label="Close city selector">
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="hdr-city__form">
                <label className="hdr-city__field">
                  <span className="hdr-city__label">Property Type</span>
                  <span className="hdr-city__select">
                    <select value={cityPropertyType} onChange={(event) => setCityPropertyType(event.target.value)} aria-label="Property type">
                      {CITY_TYPE_OPTIONS[cityTab].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} aria-hidden="true" />
                  </span>
                </label>

                <label className="hdr-city__field hdr-city__field--grow">
                  <span className="hdr-city__label">City or Locality</span>
                  <span className="hdr-city__input">
                    <Search size={17} aria-hidden="true" />
                    <input
                      type="text"
                      value={cityQuery}
                      onChange={(event) => {
                        setCityQuery(event.target.value);
                        setCitySuggestOpen(true);
                      }}
                      onFocus={() => setCitySuggestOpen(true)}
                      onBlur={() => setCitySuggestOpen(false)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          event.preventDefault();
                          setCitySuggestOpen(false);
                          handleCityExplore();
                        }
                      }}
                      placeholder={`Search city or locality to find ${activeCityTab.verb.toLowerCase()}`}
                      aria-label="City or locality"
                      autoComplete="off"
                    />
                    {citySuggestOpen && citySuggestions.length > 0 && (
                      <ul className="hdr-city__suggest animate-dropdown" role="listbox" aria-label="City suggestions">
                        {citySuggestions.map((suggestion) => (
                          <li key={suggestion.key}>
                            <button
                              type="button"
                              role="option"
                              aria-selected="false"
                              onMouseDown={(event) => event.preventDefault()}
                              onClick={() => {
                                setCityQuery(suggestion.value);
                                setCitySuggestOpen(false);
                                if (!suggestion.isLocality) setSelectedCity(suggestion.value);
                              }}
                            >
                              <span className="hdr-city__suggest-main">
                                <MapPin size={14} aria-hidden="true" />
                                <strong>{suggestion.label}</strong>
                              </span>
                              <span className="hdr-city__suggest-meta">{suggestion.meta}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </span>
                </label>

                <button type="button" className="btn btn-primary hdr-city__explore" onClick={handleCityExplore}>
                  Explore <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="hdr-city__popular">
                <span className="hdr-city__popular-label">{activeCityTab.verb} in</span>
                <div className="hdr-city__chips">
                  {cities.map((city) => (
                    <button key={city.id} type="button" className="hdr-city__chip" onClick={() => handleCityChip(city)}>
                      {city.name}
                      <em>{city.counts[activeCityTab.countKey]}</em>
                    </button>
                  ))}
                </div>
              </div>

              <div className="hdr-city__quick">
                <span className="hdr-city__popular-label">Quick links</span>
                <div className="hdr-city__chips">
                  {['All Kerala', 'Kochi', 'Trivandrum', 'For NRI (Gulf & Global)'].map((link) => (
                    <button
                      key={link}
                      type="button"
                      className="hdr-city__chip hdr-city__chip--quick"
                      onClick={() => handleCityQuickLink(link)}
                    >
                      {link}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Right slide-over drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.button
              type="button"
              className="hdr-drawer__overlay"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              className="hdr-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: '102%' }}
              animate={{ x: 0 }}
              exit={{ x: '102%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="hdr-drawer__head">
                <span className="hdr__logo hdr-drawer__logo">
                  <span className="hdr__logo-mark" aria-hidden="true">KL</span>
                  <span className="hdr__logo-text">Properties</span>
                </span>
                <button type="button" className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <div className="hdr-drawer__body">
                <div className="hdr-drawer__cta">
                  {user ? (
                    <div className="hdr-drawer__user">
                      <span className="hdr__avatar hdr__avatar--lg">{user.name.charAt(0).toUpperCase()}</span>
                      <div>
                        <strong>{user.name}</strong>
                        <span>{user.phone ? `+91 ${user.phone}` : 'Signed in to KL Properties'}</span>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-block"
                      onClick={() => {
                        setDrawerOpen(false);
                        openModal('login');
                      }}
                    >
                      <User size={16} aria-hidden="true" /> Login / Register
                    </button>
                  )}
                  <button type="button" className="btn btn-outline btn-block" onClick={handlePostProperty}>
                    <PlusCircle size={16} aria-hidden="true" /> Post Property <span className="badge badge--free">FREE</span>
                  </button>
                </div>

                <nav className="hdr-drawer__nav" aria-label="Menu categories">
                  {drawerMenus.map((item) => {
                    const Icon = ICONS[item.icon] || Home;
                    const isOpen = drawerAccordion === item.id;
                    return (
                      <div className={`hdr-acc ${isOpen ? 'is-open' : ''}`} key={item.id}>
                        <button
                          type="button"
                          className="hdr-acc__btn"
                          onClick={() => setDrawerAccordion(isOpen ? null : item.id)}
                          aria-expanded={isOpen}
                        >
                          <span className="hdr-acc__title">
                            <Icon size={17} aria-hidden="true" />
                            {item.title}
                            {item.badge && <span className="badge badge--new">{item.badge}</span>}
                          </span>
                          <ChevronDown size={17} className="hdr-acc__caret" aria-hidden="true" />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              className="hdr-acc__panel"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            >
                              <ul>
                                {item.links.map((link) => (
                                  <li key={link}>
                                    <button type="button" onClick={() => goSearch(link)}>
                                      <span>{link}</span>
                                      <ChevronRight size={14} aria-hidden="true" />
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </nav>

                <div className="hdr-drawer__cities">
                  <h4>Explore by city</h4>
                  <div className="hdr-drawer__city-grid">
                    {cities.map((city) => (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => {
                          setSelectedCity(city.name);
                          goSearch(`Property in ${city.name}`);
                        }}
                      >
                        {city.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="hdr-drawer__support">
                  <a href="tel:18004155055">
                    <Phone size={16} aria-hidden="true" /> 1800 41 55055
                  </a>
                  <button type="button" onClick={openVoice}>
                    <Mic size={16} aria-hidden="true" /> Voice search
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
