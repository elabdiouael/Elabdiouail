'use client';

import { createContext, useContext } from 'react';

/**
 * Site-wide actions for the 2D portfolio: goTo3D(exhibitId) (arch wipe → museum),
 * notify(message), openCase(projectId), openPalette(), setSkillFilter(skill).
 */
export const PortfolioContext = createContext(null);

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside <Portfolio2D>');
  return ctx;
}
