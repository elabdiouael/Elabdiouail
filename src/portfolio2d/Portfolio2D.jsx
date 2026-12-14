'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { useGameStore } from '@/store/useGameStore';
import { PortfolioContext } from '@/portfolio2d/context';
import { ArchIris } from '@/portfolio2d/components/animation/ArchIris';
import { CommandPalette } from '@/portfolio2d/components/navigation/CommandPalette';
import { CompassRail } from '@/portfolio2d/components/navigation/CompassRail';
import { CustomCursor } from '@/portfolio2d/components/feedback/CustomCursor';
import { Navbar } from '@/portfolio2d/components/navigation/Navbar';
import { Toast } from '@/portfolio2d/components/feedback/Toast';
import { takePendingExhibit2D } from '@/portfolio2d/hooks/useModeRouting';
import { useMoodTheme } from '@/portfolio2d/hooks/useMoodTheme';
import { useSiteKeys } from '@/portfolio2d/hooks/useSiteKeys';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { Preloader } from '@/portfolio2d/components/animation/Preloader';
import { SmoothScroll } from '@/portfolio2d/components/animation/SmoothScroll';
import { AboutSection } from '@/portfolio2d/sections/AboutSection';
import { ContactSection } from '@/portfolio2d/sections/ContactSection';
import { HeroSection } from '@/portfolio2d/sections/HeroSection';
import { LabSection } from '@/portfolio2d/sections/LabSection';
import { LevelSection } from '@/portfolio2d/sections/LevelSection';
import { JourneySection } from '@/portfolio2d/sections/JourneySection';
import { ManifestoSection } from '@/portfolio2d/sections/ManifestoSection';
import { ProjectCaseModal } from '@/portfolio2d/components/modal/ProjectCaseModal';
import { SkillsSection } from '@/portfolio2d/sections/SkillsSection';
import { WorkSection } from '@/portfolio2d/sections/WorkSection';
import { useStageDriver } from '@/portfolio2d/components/background/InteractiveBackground/useStageDriver';
import styles from '@/portfolio2d/Portfolio2D.module.css';

const InteractiveBackground = dynamic(() => import('@/portfolio2d/components/background/InteractiveBackground/InteractiveBackground'), { ssr: false });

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
        {hasWebGL && <InteractiveBackground isTouch={isTouch} />}
        <SmoothScroll />
        <a href="#exhibits" className={styles.skip}>Skip to work</a>
        <Navbar hasWebGL={hasWebGL} />
        <CompassRail />
        <main className={styles.main}>
          <HeroSection hasWebGL={hasWebGL} />
          <ManifestoSection />
          <AboutSection />
          <SkillsSection />
          <LevelSection />
          <LabSection hasWebGL={hasWebGL} />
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
