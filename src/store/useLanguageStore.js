import { create } from 'zustand';
import { UI } from '@/data/ui';

const STORAGE_KEY = 'museum-language';

/** The visitor's last choice, else the browser's language; an Arabic one starts in darija. */
function startLanguage() {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (UI[stored]) return stored;
  } catch {
    /* storage unavailable (private mode) */
  }
  const tag = navigator.language || 'en';
  return tag.startsWith('fr') ? 'fr' : /^(ar|ary|ber|zgh|shi)/.test(tag) ? 'ary' : 'en';
}

/** Language of the museum's interface and of everything Zelli says by itself. */
export const useLanguageStore = create((set) => ({
  language: startLanguage(),
  setLanguage: (language) => {
    if (!UI[language]) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      /* kept for this visit only */
    }
    set({ language });
  },
}));

/** The interface texts in the visitor's language, outside React. */
export const currentText = () => UI[useLanguageStore.getState().language];
