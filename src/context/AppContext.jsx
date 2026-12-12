import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { defaultCmsContent } from '../data/defaultContent';
import { siteConfig } from '../config/siteConfig';

const LANG_KEY = 'petroshield_lang_v1';
const CONTACTS_KEY = 'petroshield_contacts_v1';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' || saved === 'id' ? saved : siteConfig.defaultLocale;
    } catch {
      return siteConfig.defaultLocale;
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [lang]);

  const setLang = useCallback((nextLang) => {
    setLangState(nextLang === 'en' ? 'en' : 'id');
  }, []);

  /**
   * Resolve localized values seamlessly: accepts either a plain string
   * or an object `{ en: ..., id: ... }`.
   */
  const t = useCallback(
    (value) => {
      if (value == null) return '';
      if (typeof value === 'string' || Array.isArray(value)) return value;
      if (typeof value === 'object' && ('en' in value || 'id' in value)) {
        return value[lang] ?? value.en ?? value.id ?? '';
      }
      return value;
    },
    [lang]
  );

  const submitContactMessage = useCallback((payload) => {
    const record = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      submittedAt: new Date().toISOString(),
      ...payload,
    };
    try {
      const raw = localStorage.getItem(CONTACTS_KEY);
      const existing = raw ? JSON.parse(raw) : [];
      const next = Array.isArray(existing) ? [record, ...existing] : [record];
      localStorage.setItem(CONTACTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    return record;
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        content: defaultCmsContent,
        submitContactMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
