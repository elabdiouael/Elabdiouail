'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useGameStore } from '@/store/useGameStore';
import { PortfolioContext } from './context';
import { ArchIris } from './components/ArchIris';
import { CommandPalette } from './components/CommandPalette';
import { CompassRail } from './components/CompassRail';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { takePendingExhibit2D } from './hooks/useModeRouting';
import { useMoodTheme } from './hooks/useMoodTheme';
import { useSiteKeys } from './hooks/useSiteKeys';
import { ScrollTrigger } from './motion/gsap';
import { Preloader } from './motion/Preloader';
import { SmoothScroll } from './motion/SmoothScroll';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { HeroSection } from './sections/HeroSection';
import { JourneySection } from './sections/JourneySection';
import { ManifestoSection } from './sections/ManifestoSection';
import { ProjectCaseModal } from './sections/ProjectCaseModal';
import { SkillsSection } from './sections/SkillsSection';
import { WorkSection } from './sections/WorkSection';
import { useStageDriver } from './stage/useStageDriver';
import styles from './Portfolio2D.module.css';

const Stage = dynamic(() => import('./stage/Stage'), { ssr: false });

/**
 * The 2D portfolio: a fixed 3D stage (shader + morphing zellige swarm) behind
 * smooth-scrolled editorial sections. Same data and atmosphere as the 3D
 * museum, with deep links into it.
 */
export default function Portfolio2D({ hasWebGL, isTouch }) {
  const rootRef = useRef(null);
  useMoodTheme(rootRef);
  const [introDone, setIntroDone] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [caseId, setCaseId] = useState(null);
  const [toast, setToast] = useState(null);
  const [skill, setSkill] = useState(null);
  const [portal, setPortal] = useState(undefined); // exhibit id (or null) while the arch wipe closes

  const notify = useCallback((text) => setToast({ text, id: Date.now() }), []);
  const goTo3D = useCallback((id) => (hasWebGL ? setPortal(id ?? null) : notify('3D needs WebGL — not available on this device')), [hasWebGL, notify]);
  const togglePalette = useCallback(() => setPaletteOpen((o) => !o), []);
  const finishIntro = useCallback(() => {
    setIntroDone(true);
    ScrollTrigger.refresh();
  }, []);
  const actions = useMemo(
    () => ({ goTo3D, notify, introDone, openCase: setCaseId, openPalette: () => setPaletteOpen(true), skill, setSkillFilter: setSkill }),
    [goTo3D, notify, introDone, skill],
  );
  useSiteKeys({ togglePalette });
  useStageDriver(true);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), PORTFOLIO2D_CONFIG.motion.toastMs);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const id = takePendingExhibit2D();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot ?exhibit= deep link
    if (id) setCaseId(id);
  }, []);

  const enter = useCallback(() => useGameStore.getState().enterMuseumAt(portal), [portal]);

  return (
    <PortfolioContext.Provider value={actions}>
      <div ref={rootRef} className={styles.root}>
        {hasWebGL && <Stage isTouch={isTouch} />}
        <SmoothScroll />
        <a href="#exhibits" className={styles.skip}>Skip to work</a>
        <Navbar hasWebGL={hasWebGL} />
        <CompassRail />
        <main className={styles.main}>
          <HeroSection hasWebGL={hasWebGL} />
          <ManifestoSection />
          <AboutSection />
          <SkillsSection />
          <JourneySection />
          <WorkSection />
          <ContactSection hasWebGL={hasWebGL} />
        </main>
        <ProjectCaseModal id={caseId} onChange={setCaseId} />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} hasWebGL={hasWebGL} />
        <Toast message={toast} />
        <CustomCursor />
        <Preloader onDone={finishIntro} />
        {portal !== undefined && <ArchIris direction="close" onDone={enter} />}
      </div>
    </PortfolioContext.Provider>
  );
}
