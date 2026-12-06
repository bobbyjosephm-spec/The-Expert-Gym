import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

export type ThemeMode = 'dark' | 'light';
export type CurrencyCode = 'INR' | 'USD';
export type WeightUnit = 'KG' | 'LB';

// Illustrative fixed exchange rate for display toggle (1 USD ≈ 84 INR)
const INR_PER_USD = 84;

export interface TrialModalContext {
  open: boolean;
  subject?: string;
  defaultGoal?: string;
}

interface ClubContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  weightUnit: WeightUnit;
  setWeightUnit: (u: WeightUnit) => void;
  formatPrice: (inrAmount: number) => string;
  formatWeight: (kgAmount: number) => string;
  savedIds: string[];
  toggleSaved: (programmeId: string) => void;
  isSaved: (programmeId: string) => boolean;
  compareIds: string[];
  toggleCompare: (programmeId: string) => void;
  removeCompare: (programmeId: string) => void;
  clearCompare: () => void;
  isCompared: (programmeId: string) => boolean;
  compareDrawerOpen: boolean;
  setCompareDrawerOpen: (open: boolean) => void;
  savedDrawerOpen: boolean;
  setSavedDrawerOpen: (open: boolean) => void;
  galleryOpen: boolean;
  setGalleryOpen: (open: boolean) => void;
  trialModal: TrialModalContext;
  openTrialModal: (opts?: {subject?: string; defaultGoal?: string}) => void;
  closeTrialModal: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const ClubContext = createContext<ClubContextValue | null>(null);

const STORAGE_SAVED = 'eg_saved_programmes_v1';
const STORAGE_COMPARE = 'eg_compare_programmes_v1';
const STORAGE_THEME = 'eg_theme_v1';

function readStorageArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function ClubProvider({children}: {children: React.ReactNode}) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_THEME);
      return stored === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [weightUnit, setWeightUnit] = useState<WeightUnit>('KG');
  const [savedIds, setSavedIds] = useState<string[]>(() => readStorageArray(STORAGE_SAVED));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorageArray(STORAGE_COMPARE).slice(0, 3)
  );
  const [compareDrawerOpen, setCompareDrawerOpen] = useState(false);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [trialModal, setTrialModal] = useState<TrialModalContext>({open: false});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_COMPARE, JSON.stringify(compareIds));
    } catch {
      // Ignore storage errors
    }
  }, [compareIds]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const formatPrice = useCallback(
    (inrAmount: number) => {
      if (currency === 'INR') {
        return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
      }
      const usd = Math.round(inrAmount / INR_PER_USD);
      return `$${usd.toLocaleString('en-US')}`;
    },
    [currency]
  );

  const formatWeight = useCallback(
    (kgAmount: number) => {
      if (weightUnit === 'KG') {
        return `${Number(kgAmount.toFixed(1))} kg`;
      }
      const lbs = kgAmount * 2.20462;
      return `${Number(lbs.toFixed(1))} lb`;
    },
    [weightUnit]
  );

  const toggleSaved = useCallback(
    (programmeId: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(programmeId);
        const next = exists ? prev.filter((id) => id !== programmeId) : [...prev, programmeId];
        showToast(exists ? 'Removed from saved programmes' : 'Programme saved to your list');
        return next;
      });
    },
    [showToast]
  );

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  const toggleCompare = useCallback(
    (programmeId: string) => {
      setCompareIds((prev) => {
        if (prev.includes(programmeId)) {
          showToast('Removed from comparison');
          return prev.filter((id) => id !== programmeId);
        }
        if (prev.length >= 3) {
          showToast('Compare up to 3 programmes at a time');
          setCompareDrawerOpen(true);
          return prev;
        }
        showToast('Added to programme comparison');
        return [...prev, programmeId];
      });
    },
    [showToast]
  );

  const removeCompare = useCallback((id: string) => {
    setCompareIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const clearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  const isCompared = useCallback((id: string) => compareIds.includes(id), [compareIds]);

  const openTrialModal = useCallback((opts?: {subject?: string; defaultGoal?: string}) => {
    setTrialModal({open: true, subject: opts?.subject, defaultGoal: opts?.defaultGoal});
  }, []);

  const closeTrialModal = useCallback(() => {
    setTrialModal({open: false});
  }, []);

  return (
    <ClubContext.Provider
      value={{
        theme,
        toggleTheme,
        currency,
        setCurrency,
        weightUnit,
        setWeightUnit,
        formatPrice,
        formatWeight,
        savedIds,
        toggleSaved,
        isSaved,
        compareIds,
        toggleCompare,
        removeCompare,
        clearCompare,
        isCompared,
        compareDrawerOpen,
        setCompareDrawerOpen,
        savedDrawerOpen,
        setSavedDrawerOpen,
        galleryOpen,
        setGalleryOpen,
        trialModal,
        openTrialModal,
        closeTrialModal,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </ClubContext.Provider>
  );
}

export function useClub() {
  const ctx = useContext(ClubContext);
  if (!ctx) throw new Error('useClub must be used inside ClubProvider');
  return ctx;
}
