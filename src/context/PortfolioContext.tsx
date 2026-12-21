import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import { ContactInquiry, PortfolioData } from '../types/portfolio';

const BANNER_DISMISSED_KEY = 'anand_banner_dismissed_v1';

export interface ToastItem {
  id: string;
  message: string;
}

interface PortfolioContextValue {
  data: PortfolioData;
  toasts: ToastItem[];
  notify: (message: string) => void;
  dismissBanner: () => void;
  addInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadBannerDismissed(): boolean {
  try {
    return sessionStorage.getItem(BANNER_DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(loadBannerDismissed);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const data = useMemo<PortfolioData>(
    () => ({
      ...DEFAULT_PORTFOLIO,
      profile: {
        ...DEFAULT_PORTFOLIO.profile,
        bannerVisible: DEFAULT_PORTFOLIO.profile.bannerVisible && !bannerDismissed,
      },
    }),
    [bannerDismissed]
  );

  const notify = useCallback((message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismissBanner = useCallback(() => {
    setBannerDismissed(true);
    try {
      sessionStorage.setItem(BANNER_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const addInquiry = useCallback(
    (_inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => {
      notify(`Message sent to ${DEFAULT_PORTFOLIO.profile.email}.`);
    },
    [notify]
  );

  return (
    <PortfolioContext.Provider
      value={{
        data,
        toasts,
        notify,
        dismissBanner,
        addInquiry,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}
