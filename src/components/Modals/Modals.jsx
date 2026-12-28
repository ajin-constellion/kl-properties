import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  BadgePercent,
  Check,
  CheckCircle2,
  ChevronLeft,
  FileText,
  Heart,
  Info,
  Lock,
  MapPin,
  Mic,
  Phone,
  PhoneCall,
  PlusCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { handpickedProjects, newlyLaunchedProjects, upcomingProjects, voiceSamples } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import useLockBodyScroll from '../../hooks/useLockBodyScroll';
import SmartImage from '../ui/SmartImage';
import './Modals.css';

/* ------------------------------------------------------------------ */
/*  Shared modal shell                                                  */
/* ------------------------------------------------------------------ */
function ModalShell({ children, onClose, size = 'md', label, className = '' }) {
  return (
    <motion.div
      className="modal-root"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <button type="button" className="modal-backdrop" aria-label="Close dialog" onClick={onClose} tabIndex={-1} />
      <motion.div
        className={`modal-panel modal-panel--${size} ${className}`.trim()}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.2-2.3H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.2-2.1 3.7-5.1 3.7-8.7z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.9-5.1H1.3v3C3.3 21.3 7.3 24 12 24z" />
      <path fill="#FBBC05" d="M5.1 14.3c-.3-.8-.4-1.5-.4-2.3s.2-1.6.4-2.3v-3H1.3C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l3.8-3z" />
      <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l3.8 3c1-3 3.7-5 6.9-5z" />
    </svg>
  );
}

function AgreeCheck({ checked, onChange }) {
  return (
    <label className="modal-check">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span className="modal-check__box" aria-hidden="true">
        <Check size={12} />
      </span>
      <span>
        I agree to the <u>Terms of Use</u> &amp; <u>Privacy Policy</u>.
      </span>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/*  Login / Register modal                                              */
/* ------------------------------------------------------------------ */
function LoginModal({ payload, onClose }) {
  const { login } = useApp();
  const [mode, setMode] = useState('login');
  const [step, setStep] = useState('form');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Owner');
  const [otp, setOtp] = useState('');
  const [agree, setAgree] = useState(true);
  const [error, setError] = useState('');

  const intent = payload?.intent;
  const intentCopy =
    intent === 'post-property'
      ? 'Sign in to post your property for FREE'
      : intent === 'owner-services'
        ? 'Sign in to unlock owner services'
        : null;

  const switchMode = (next) => {
    setMode(next);
    setStep('form');
    setOtp('');
    setError('');
  };

  const setPhoneDigits = (value) => setPhone(value.replace(/\D/g, '').slice(0, 10));

  const submitLogin = (event) => {
    event.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (!agree) {
      setError('Please accept the Terms of Use and Privacy Policy to continue.');
      return;
    }
    setError('');
    setStep('otp');
  };

  const submitOtp = (event) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError('Enter the 6-digit OTP (demo: any 6 digits work).');
      return;
    }
    login({ name: 'Guest User', phone });
    onClose();
  };

  const submitRegister = (event) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter a valid email address, or leave it blank.');
      return;
    }
    if (!agree) {
      setError('Please accept the Terms of Use and Privacy Policy to continue.');
      return;
    }
    login({ name: name.trim(), phone, email: email.trim(), role });
    onClose();
  };

  const handleGoogle = () => {
    login({ name: 'Guest User', phone: '9876543210', email: 'guest@example.com' });
    onClose();
  };

  return (
    <ModalShell key="login" size="xl" label="Login to KL Properties" onClose={onClose} className="login-modal">
      <aside className="login__aside">
        <span className="login__aside-logo">
          KL <span>Properties</span>
        </span>
        <h3>Your search, saved in one place</h3>
        <ul>
          <li>
            <Heart size={16} aria-hidden="true" /> Shortlist and compare homes
          </li>
          <li>
            <Phone size={16} aria-hidden="true" /> Contact owners and builders directly
          </li>
          <li>
            <PlusCircle size={16} aria-hidden="true" /> Post your property for FREE
          </li>
          <li>
            <Sparkles size={16} aria-hidden="true" /> New-launch and price-drop alerts
          </li>
        </ul>
        <p className="login__aside-note">Demo sign-in: no OTP or password is actually sent.</p>
      </aside>

      <div className="login__main">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog">
          <X size={20} aria-hidden="true" />
        </button>

        {intentCopy && (
          <div className="login__intent">
            <Sparkles size={14} aria-hidden="true" /> {intentCopy}
          </div>
        )}

        <div className="login__tabs" role="tablist" aria-label="Login or register">
          {[
            { id: 'login', label: 'Login' },
            { id: 'register', label: 'Register' },
          ].map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`login__tab ${active ? 'is-active' : ''}`}
                onClick={() => switchMode(item.id)}
              >
                {active && (
                  <motion.span
                    layoutId="login-toggle-bg"
                    className="login__tab-bg"
                    transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {mode === 'login' && step === 'form' && (
          <form className="login__form" onSubmit={submitLogin} noValidate>
            <h3 className="login__form-title">Welcome back</h3>
            <p className="login__form-sub">Login with your mobile number to continue.</p>
            <div className="field">
              <label className="field__label" htmlFor="login-phone">
                Mobile number
              </label>
              <div className="field__phone">
                <span>+91</span>
                <input
                  id="login-phone"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(event) => setPhoneDigits(event.target.value)}
                  placeholder="10-digit mobile number"
                  autoFocus
                />
              </div>
            </div>
            <button
              type="button"
              className="login__demo"
              onClick={() => {
                setPhone('9876543210');
                setError('');
              }}
            >
              Use demo number 98765 43210
            </button>
            <AgreeCheck checked={agree} onChange={setAgree} />
            {error && (
              <p className="modal-error" role="alert">
                <AlertCircle size={15} aria-hidden="true" /> {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-lg btn-block">
              Continue <ArrowRight size={17} aria-hidden="true" />
            </button>
            <div className="login__divider">
              <span>or continue with</span>
            </div>
            <button type="button" className="btn btn-outline btn-block login__google" onClick={handleGoogle}>
              <GoogleIcon /> Continue with Google
            </button>
          </form>
        )}

        {mode === 'login' && step === 'otp' && (
          <form className="login__form" onSubmit={submitOtp} noValidate>
            <button
              type="button"
              className="login__back"
              onClick={() => {
                setStep('form');
                setOtp('');
                setError('');
              }}
            >
              <ChevronLeft size={15} aria-hidden="true" /> Change number
            </button>
            <h3 className="login__form-title">Verify your number</h3>
            <p className="login__form-sub">
              We’ve sent a 6-digit OTP to <strong>+91 {phone}</strong>. (Demo: enter any 6 digits.)
            </p>
            <div className="field">
              <label className="field__label" htmlFor="login-otp">
                Enter OTP
              </label>
              <input
                id="login-otp"
                className="field__input field__input--otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="••••••"
                autoFocus
              />
            </div>
            {error && (
              <p className="modal-error" role="alert">
                <AlertCircle size={15} aria-hidden="true" /> {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-lg btn-block">
              Verify &amp; Login <ArrowRight size={17} aria-hidden="true" />
            </button>
            <p className="login__form-sub">By continuing you agree to receive booking and account updates from KL Properties.</p>
          </form>
        )}

        {mode === 'register' && (
          <form className="login__form" onSubmit={submitRegister} noValidate>
            <h3 className="login__form-title">Create your free account</h3>
            <p className="login__form-sub">Tell us who you are so we can personalise your search.</p>
            <div className="field">
              <label className="field__label" htmlFor="reg-name">
                Full name
              </label>
              <input
                id="reg-name"
                className="field__input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Ananya Gupta"
                autoComplete="name"
                autoFocus
              />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="reg-phone">
                Mobile number
              </label>
              <div className="field__phone">
                <span>+91</span>
                <input
                  id="reg-phone"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(event) => setPhoneDigits(event.target.value)}
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="reg-email">
                Email <em>(optional)</em>
              </label>
              <input
                id="reg-email"
                type="email"
                className="field__input"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div className="field">
              <span className="field__label">I am a</span>
              <div className="login__roles" role="group" aria-label="I am a">
                {['Owner', 'Tenant', 'Buyer', 'Dealer', 'Builder'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`login__role ${role === item ? 'is-active' : ''}`}
                    aria-pressed={role === item}
                    onClick={() => setRole(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <AgreeCheck checked={agree} onChange={setAgree} />
            {error && (
              <p className="modal-error" role="alert">
                <AlertCircle size={15} aria-hidden="true" /> {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-lg btn-block">
              Create Account <ArrowRight size={17} aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
}

/* ------------------------------------------------------------------ */
/*  View Number / Contact Developer modal                               */
/* ------------------------------------------------------------------ */
function ContactModal({ payload, onClose }) {
  const { user, showToast } = useApp();
  const project = payload?.project || {};
  const [name, setName] = useState(user && user.name !== 'Guest User' ? user.name : '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [revealed, setRevealed] = useState(false);

  const revealedPhone = project.phone || '+91 98765 43210';
  const digits = revealedPhone.replace(/\D/g, '');
  const maskedPhone = `+91 98•••• ••${digits.slice(-2)}`;
  const refCode = `KLP-${(project.id || 'KLP').replace(/[^a-z0-9]/gi, '').slice(0, 3).toUpperCase()}${String(
    (project.name || 'Home').length + 17,
  ).padStart(3, '0')}`;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter a valid email address, or leave it blank.');
      return;
    }
    setError('');
    setRevealed(true);
    showToast('Number revealed. The developer will contact you shortly.', 'success');
  };

  return (
    <ModalShell key="contact" size="md" label="View number and contact developer" onClose={onClose}>
      <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog">
        <X size={20} aria-hidden="true" />
      </button>
      <div className="contact">
        <span className="modal-eyebrow">
          <PhoneCall size={14} aria-hidden="true" /> Contact developer
        </span>
        <h2 className="modal-title">View number &amp; connect</h2>

        {project.name && (
          <div className="contact__project">
            <div className="contact__thumb">
              <SmartImage src={project.image} alt={project.name} fallbackLabel={project.name} />
            </div>
            <div className="contact__info">
              <strong>{project.name}</strong>
              <span>
                {project.developer ? `${project.developer} · ` : ''}
                {project.location}
              </span>
              <div className="contact__meta">
                {project.price && (
                  <b>
                    {project.price}
                    {project.priceNote ? ` ${project.priceNote}` : ''}
                  </b>
                )}
                {project.config && <span className="pill">{project.config}</span>}
              </div>
              {project.rera && (
                <small>
                  <BadgeCheck size={13} aria-hidden="true" /> RERA: {project.rera}
                </small>
              )}
              {!revealed && (
                <span className="contact__masked">
                  <Lock size={12} aria-hidden="true" /> {maskedPhone}
                </span>
              )}
            </div>
          </div>
        )}

        {!revealed ? (
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label className="field__label" htmlFor="contact-name">
                Your name
              </label>
              <input
                id="contact-name"
                className="field__input"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Ananya Gupta"
                autoComplete="name"
                autoFocus
              />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="contact-phone">
                Mobile number
              </label>
              <div className="field__phone">
                <span>+91</span>
                <input
                  id="contact-phone"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(event) => setPhone(event.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="contact-email">
                Email <em>(optional)</em>
              </label>
              <input
                id="contact-email"
                type="email"
                className="field__input"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            {error && (
              <p className="modal-error" role="alert">
                <AlertCircle size={15} aria-hidden="true" /> {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary btn-block btn-lg">
              <PhoneCall size={17} aria-hidden="true" /> View Number &amp; Contact
            </button>
            <p className="contact__privacy">
              <ShieldCheck size={14} aria-hidden="true" /> Your number is shared only with this developer. No spam calls.
            </p>
          </form>
        ) : (
          <div className="contact__revealed">
            <span className="contact__revealed-label">Developer’s number</span>
            <a className="contact__number" href={`tel:${revealedPhone.replace(/\s+/g, '')}`}>
              <PhoneCall size={22} aria-hidden="true" /> {revealedPhone}
            </a>
            <p>
              Hi {name.trim().split(' ')[0]}, your enquiry for <strong>{project.name || 'this project'}</strong> is ready.
              Quote reference <strong>{refCode}</strong> when you call.
            </p>
            <div className="contact__revealed-actions">
              <a className="btn btn-primary" href={`tel:${revealedPhone.replace(/\s+/g, '')}`}>
                <Phone size={16} aria-hidden="true" /> Call now
              </a>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

/* ------------------------------------------------------------------ */
/*  Voice search modal (listening pulse)                                */
/* ------------------------------------------------------------------ */
const VOICE_STAGES = ['Listening…', 'Hearing you…', 'Almost there…'];

function VoiceModal({ payload, onClose }) {
  const indexRef = useRef(Math.floor(Math.random() * voiceSamples.length));
  const [runId, setRunId] = useState(0);
  const [phase, setPhase] = useState('listening');
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState(0);

  useEffect(() => {
    setPhase('listening');
    setQuery('');
    setStage(0);
    const stageTimer = setInterval(() => {
      setStage((prev) => Math.min(prev + 1, VOICE_STAGES.length - 1));
    }, 800);
    const doneTimer = setTimeout(() => {
      setStage(VOICE_STAGES.length - 1);
      setQuery(voiceSamples[indexRef.current % voiceSamples.length]);
      setPhase('found');
    }, 2600);
    return () => {
      clearInterval(stageTimer);
      clearTimeout(doneTimer);
    };
  }, [runId]);

  const retry = () => {
    indexRef.current += 1;
    setRunId((prev) => prev + 1);
  };

  const applyQuery = () => {
    const spoken = query || voiceSamples[indexRef.current % voiceSamples.length];
    if (payload?.onResult) {
      payload.onResult(spoken);
    } else {
      onClose();
    }
  };

  return (
    <ModalShell key="voice" size="sm" label="Voice search" onClose={onClose} className="voice-modal">
      <button type="button" className="modal-close modal-close--dark" onClick={onClose} aria-label="Close dialog">
        <X size={20} aria-hidden="true" />
      </button>
      <div className="voice">
        <span className="modal-eyebrow modal-eyebrow--center">
          <Mic size={14} aria-hidden="true" /> Voice search
        </span>
        <h2 className="modal-title modal-title--center">{phase === 'listening' ? 'Listening…' : 'Got it!'}</h2>

        <div className={`voice__orb ${phase === 'listening' ? 'is-listening' : 'is-found'}`}>
          {phase === 'listening' && (
            <>
              <span className="pulse-ring" aria-hidden="true" />
              <span className="pulse-ring" aria-hidden="true" />
              <span className="pulse-ring" aria-hidden="true" />
            </>
          )}
          <span className="voice__orb-core" aria-hidden="true">
            {phase === 'listening' ? <Mic size={30} /> : <Check size={32} />}
          </span>
        </div>

        {phase === 'listening' ? (
          <>
            <p className="voice__hint" aria-live="polite">
              {VOICE_STAGES[stage]}
            </p>
            <p className="voice__example">Try saying: “{voiceSamples[indexRef.current % voiceSamples.length]}”</p>
            <button type="button" className="voice__cancel" onClick={onClose}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <p className="voice__recognized">“{query}”</p>
            <div className="voice__actions">
              <button type="button" className="btn btn-primary" onClick={applyQuery}>
                <Search size={16} aria-hidden="true" /> Search now
              </button>
              <button type="button" className="btn btn-outline" onClick={retry}>
                <RefreshCw size={16} aria-hidden="true" /> Try again
              </button>
            </div>
            <button type="button" className="voice__cancel" onClick={onClose}>
              Close
            </button>
          </>
        )}
      </div>
    </ModalShell>
  );
}

/* ------------------------------------------------------------------ */
/*  Search results preview modal                                        */
/* ------------------------------------------------------------------ */
const RESULT_POOL = [
  ...newlyLaunchedProjects.map((project) => ({ ...project, badgeText: 'New Launch' })),
  ...handpickedProjects.map((project) => ({ ...project, badgeText: 'Featured' })),
  ...upcomingProjects.map((project) => ({ ...project, badgeText: 'Upcoming' })),
];

function ResultsModal({ payload, onClose }) {
  const { openModal, shortlist, toggleShortlist } = useApp();
  const query = payload?.query || 'All properties in Kerala';
  const summary = Array.isArray(payload?.summary) ? payload.summary : [];

  const seed = query.split('').reduce((total, character) => total + character.charCodeAt(0), 0);
  const rotated = RESULT_POOL.map((_, index) => RESULT_POOL[(index + seed) % RESULT_POOL.length]);
  const results = rotated.slice(0, 6);

  return (
    <ModalShell key="results" size="lg" label="Search results preview" onClose={onClose}>
      <div className="results">
        <div className="results__head">
          <div>
            <span className="modal-eyebrow">
              <Search size={14} aria-hidden="true" /> Search results
            </span>
            <h2 className="modal-title">
              {results.length} properties matching “{query}”
            </h2>
            {summary.length > 0 && (
              <div className="results__chips">
                {summary.map((item, index) => (
                  <span className="chip" key={`${item}-${index}`}>
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
          <button type="button" className="modal-close modal-close--inline" onClick={onClose} aria-label="Close dialog">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="results__list">
          {results.map((project) => {
            const saved = shortlist.some((item) => item.id === project.id);
            return (
              <article className="res-card" key={project.id}>
                <div className="res-card__media">
                  <SmartImage src={project.image} alt={project.name} fallbackLabel={project.name} />
                  <span className="badge res-card__badge">{project.badgeText}</span>
                </div>
                <div className="res-card__body">
                  <div className="res-card__head">
                    <div>
                      <h3 className="res-card__name">{project.name}</h3>
                      <p className="res-card__dev">{project.developer}</p>
                    </div>
                    <motion.button
                      type="button"
                      className={`res-card__star ${saved ? 'is-active' : ''}`}
                      onClick={() => toggleShortlist(project)}
                      aria-pressed={saved}
                      aria-label={saved ? `Remove ${project.name} from shortlist` : `Shortlist ${project.name}`}
                      whileTap={{ scale: 0.82 }}
                      animate={saved ? { scale: [1, 1.28, 0.95, 1] } : { scale: 1 }}
                      transition={{ type: 'spring', stiffness: 480, damping: 14 }}
                    >
                      <Star size={17} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
                    </motion.button>
                  </div>
                  <p className="res-card__loc">
                    <MapPin size={13} aria-hidden="true" /> {project.location}
                  </p>
                  <div className="res-card__tags">
                    <span className="pill">{project.config}</span>
                    <span className="badge badge--green-soft">
                      <BadgePercent size={11} aria-hidden="true" /> @zero brokerage
                    </span>
                  </div>
                  <p className="res-card__rera" title={`RERA: ${project.rera}`}>
                    <BadgeCheck size={13} aria-hidden="true" /> RERA: {project.rera}
                  </p>
                  <div className="res-card__foot">
                    <div className="res-card__price">
                      <strong>{project.price}</strong>
                      <span>{project.priceNote || 'onwards'}</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => openModal('contact', { project })}
                    >
                      <Phone size={14} aria-hidden="true" /> View Number
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="results__foot">
          <span>
            <ShieldCheck size={14} aria-hidden="true" /> Showing top verified matches from a demo dataset
          </span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

/* ------------------------------------------------------------------ */
/*  Article preview modal                                               */
/* ------------------------------------------------------------------ */
const ARTICLE_EXCERPTS = [
  'Kerala’s residential real estate market is steadily shifting towards transparency, and buyers today have more verified information at their fingertips than ever before. K-RERA registrations, digitised land records and standardised carpet-area definitions have made it easier to compare projects on facts rather than sales pitches.',
  'Experts suggest that the right approach depends on your holding period, financing plan and risk appetite. While ready-to-move homes offer immediate possession and clarity on quality, well-located under-construction projects can offer better price appreciation when the developer’s delivery record is strong.',
  'Before signing on the dotted line, review the title documents, approved building plans, RERA registration and payment schedule carefully. A little diligence at the shortlisting stage can save significant time and cost later — and platforms like KL Properties make it simpler to verify these details.',
];

function ArticleModal({ payload, onClose }) {
  const { openSearch } = useApp();
  const article = payload.article;

  return (
    <ModalShell key="article" size="md" label="Article preview" onClose={onClose} className="article-modal">
      <div className="article-view">
        <div className="article-view__hero">
          <SmartImage src={article.image} alt="" fallbackLabel={article.category} />
        </div>
        <button type="button" className="modal-close modal-close--onimage" onClick={onClose} aria-label="Close dialog">
          <X size={20} aria-hidden="true" />
        </button>
        <div className="article-view__body">
          <span className="modal-eyebrow">
            <FileText size={14} aria-hidden="true" /> {article.category} · {article.readTime}
          </span>
          <h2 className="article-view__title">{article.title}</h2>
          <p className="article-view__meta">Published {article.date} · KL Properties Insights Desk</p>
          <p>{ARTICLE_EXCERPTS[0]}</p>
          <p>{ARTICLE_EXCERPTS[1]}</p>
          <blockquote>
            “The best property decision is the one you can explain in numbers — price, rent, yield and exit.”
          </blockquote>
          <p>{ARTICLE_EXCERPTS[2]}</p>
          <div className="article-view__foot">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() =>
                openSearch('K-RERA registered projects in Kerala', {
                  summary: ['Related to this article', article.category, 'Verified listings'],
                })
              }
            >
              Explore related properties <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
          <p className="article-view__demo">This is a demo article preview created for the clone.</p>
        </div>
      </div>
    </ModalShell>
  );
}

/* ------------------------------------------------------------------ */
/*  Toast notifications                                                 */
/* ------------------------------------------------------------------ */
function Toasts() {
  const { toasts, dismissToast } = useApp();
  const ICON_BY_VARIANT = { success: CheckCircle2, info: Info, error: AlertCircle };

  return (
    <div className="toasts" aria-live="polite" aria-atomic="false">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = ICON_BY_VARIANT[toast.variant] || CheckCircle2;
          return (
            <motion.div
              key={toast.id}
              className={`toast toast--${toast.variant || 'success'}`}
              role="status"
              layout
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <span className="toast__icon" aria-hidden="true">
                <Icon size={17} />
              </span>
              <span className="toast__msg">{toast.message}</span>
              <button type="button" className="toast__close" onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification">
                <X size={15} aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Root Modals controller                                              */
/* ------------------------------------------------------------------ */
export default function Modals() {
  const { modal, closeModal } = useApp();
  const isOpen = Boolean(modal);

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeModal]);

  let content = null;
  if (modal?.type === 'login') {
    content = <LoginModal key="login" payload={modal.payload} onClose={closeModal} />;
  } else if (modal?.type === 'contact') {
    content = <ContactModal key="contact" payload={modal.payload} onClose={closeModal} />;
  } else if (modal?.type === 'voice') {
    content = <VoiceModal key="voice" payload={modal.payload} onClose={closeModal} />;
  } else if (modal?.type === 'results') {
    content =
      modal.payload?.mode === 'article' && modal.payload.article ? (
        <ArticleModal key="article" payload={modal.payload} onClose={closeModal} />
      ) : (
        <ResultsModal key="results" payload={modal.payload} onClose={closeModal} />
      );
  }

  return (
    <>
      <AnimatePresence mode="wait">{content}</AnimatePresence>
      <Toasts />
    </>
  );
}
