import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [modal, setModal] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [shortlist, setShortlist] = useState([]);
  const [user, setUser] = useState(null);
  const [selectedCity, setSelectedCity] = useState('All Kerala');
  const toastIdRef = useRef(0);
  const timersRef = useRef(new Map());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const dismissToast = useCallback((id) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message, variant = 'success') => {
    toastIdRef.current += 1;
    const id = toastIdRef.current;
    setToasts((list) => [...list.slice(-2), { id, message, variant }]);
    const timer = setTimeout(() => {
      timersRef.current.delete(id);
      setToasts((list) => list.filter((toast) => toast.id !== id));
    }, 3600);
    timersRef.current.set(id, timer);
  }, []);

  const openModal = useCallback((type, payload = null) => {
    setModal({ type, payload });
  }, []);

  const closeModal = useCallback(() => setModal(null), []);

  const openSearch = useCallback((query, extra = {}) => {
    setModal({
      type: 'results',
      payload: { query: query || 'All properties in Kerala', ...extra },
    });
  }, []);

  const login = useCallback(
    (profile) => {
      const nextUser = { name: 'Guest User', phone: '', ...profile };
      setUser(nextUser);
      showToast(`Welcome${nextUser.name ? `, ${nextUser.name.split(' ')[0]}` : ''}! You are now signed in.`, 'success');
    },
    [showToast],
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('You have been logged out.', 'info');
  }, [showToast]);

  const toggleShortlist = useCallback(
    (project) => {
      const exists = shortlist.some((item) => item.id === project.id);
      if (exists) {
        setShortlist(shortlist.filter((item) => item.id !== project.id));
        showToast(`Removed ${project.name || 'property'} from shortlist`, 'info');
      } else {
        setShortlist([
          ...shortlist,
          {
            id: project.id,
            name: project.name || project.title || project.location || 'Property',
            location: project.location || '',
            price: project.price || '',
            image: project.image || '',
          },
        ]);
        showToast('Saved to your shortlist', 'success');
      }
    },
    [shortlist, showToast],
  );

  const value = useMemo(
    () => ({
      modal,
      openModal,
      closeModal,
      openSearch,
      toasts,
      showToast,
      dismissToast,
      shortlist,
      toggleShortlist,
      user,
      login,
      logout,
      selectedCity,
      setSelectedCity,
    }),
    [
      modal,
      openModal,
      closeModal,
      openSearch,
      toasts,
      showToast,
      dismissToast,
      shortlist,
      toggleShortlist,
      user,
      login,
      logout,
      selectedCity,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
