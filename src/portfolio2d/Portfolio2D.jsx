'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useGameStore } from '@/store/useGameStore';
import { PortfolioContext } from './context';
import { ArchEntrance } from './components/ArchEntrance';
import { ArchIris } from './components/ArchIris';
import { CommandPalette } from './components/CommandPalette';
import { CompassRail } from './components/CompassRail';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { takePendingExhibit2D } from './hooks/useModeRouting';
import { useMoodTheme } from './hooks/useMoodTheme';
import { useSiteKeys } from './hooks/useSiteKeys';
import { AboutSection } from './sections/AboutSection';
import { CvContactSection } from './sections/CvContactSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectCaseModal } from './sections/ProjectCaseModal';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { TimelineSection } from './sections/TimelineSection';
import styles from './Portfolio2D.module.css';

/**
 * The 2D Architectural Portfolio — the editorial twin of the 3D museum: same
 * data, same atmosphere (useMoodStore), deep links into the museum.
 */
export default function Portfolio2D({ hasWebGL }) {
  const rootRef = useRef(null);
  useMoodTheme(rootRef);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [caseId, setCaseId] = useState(null);
  const [toast, setToast] = useState(null);
  const [skill, setSkill] = useState(null);
  const [portal, setPortal] = useState(undefined); // exhibit id (or null) while the arch wipe closes

  const notify = useCallback((text) => setToast({ text, id: Date.now() }), []);
  const goTo3D = useCallback((id) => (hasWebGL ? setPortal(id ?? null) : notify('3D needs WebGL — not available on this device')), [hasWebGL, notify]);
  const togglePalette = useCallback(() => setPaletteOpen((o) => !o), []);
  const actions = useMemo(
    () => ({ goTo3D, notify, openCase: setCaseId, openPalette: () => setPaletteOpen(true), skill, setSkillFilter: setSkill }),
    [goTo3D, notify, skill],
  );
  useSiteKeys({ togglePalette });

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), PORTFOLIO2D_CONFIG.motion.toastMs);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = takePendingExhibit2D();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot ?exhibit= deep link
    if (id) setCaseId(id);
  }, []);

  const enter = useCallback(() => useGameStore.getState().enterMuseumAt(portal), [portal]);

  return (
    <PortfolioContext.Provider value={actions}>
      <div ref={rootRef} className={styles.root}>
        <a href="#exhibits" className={styles.skip}>Skip to exhibits</a>
        <Navbar hasWebGL={hasWebGL} />
        <CompassRail />
        <main className={styles.main}>
          <HeroSection hasWebGL={hasWebGL} />
          <AboutSection hasWebGL={hasWebGL} />
          <ProjectsSection />
          <TimelineSection />
          <SkillsSection />
          <CvContactSection hasWebGL={hasWebGL} />
        </main>
        <ProjectCaseModal id={caseId} onChange={setCaseId} />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} hasWebGL={hasWebGL} />
        <Toast message={toast} />
        <CustomCursor />
        <ArchEntrance />
        {portal !== undefined && <ArchIris direction="close" onDone={enter} />}
      </div>
    </PortfolioContext.Provider>
  );
}
