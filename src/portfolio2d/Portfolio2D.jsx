'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { prefetchMuseum } from '@/lib/prefetchMuseum';
import { useBootStore } from '@/store/useBootStore';
import { useGameStore } from '@/store/useGameStore';
import { PortfolioContext } from '@/portfolio2d/context';
import { ArchIris } from '@/portfolio2d/components/animation/ArchIris';
import { CommandPalette } from '@/portfolio2d/components/navigation/CommandPalette';
import { CustomCursor } from '@/portfolio2d/components/feedback/CustomCursor';
import { Toast } from '@/portfolio2d/components/feedback/Toast';
import { takePendingExhibit2D } from '@/portfolio2d/hooks/useModeRouting';
import { scrollToTarget } from '@/portfolio2d/motion/scrollBus';
import { useMoodTheme } from '@/portfolio2d/hooks/useMoodTheme';
import { useSiteKeys } from '@/portfolio2d/hooks/useSiteKeys';
import { ScrollTrigger } from '@/portfolio2d/motion/gsap';
import { Preloader } from '@/portfolio2d/components/animation/Preloader';
import { SmoothScroll } from '@/portfolio2d/components/animation/SmoothScroll';
import { ContactSection } from '@/portfolio2d/sections/ContactSection';
import { DoorsSection } from '@/portfolio2d/sections/DoorsSection';
import { ProjectChapter } from '@/portfolio2d/sections/ProjectChapter';
import { Hud } from '@/portfolio2d/components/hud/Hud';
import { PROJECT_CHAPTERS } from '@/data/chapterContent';
import { HeroSection } from '@/portfolio2d/sections/HeroSection';
import { LabSection } from '@/portfolio2d/sections/LabSection';
import { LevelSection } from '@/portfolio2d/sections/LevelSection';
import { JourneySection } from '@/portfolio2d/sections/JourneySection';
import { ProjectCaseModal } from '@/portfolio2d/components/modal/ProjectCaseModal';
import { WorkSection } from '@/portfolio2d/sections/WorkSection';
import { useStageDriver } from '@/portfolio2d/components/background/InteractiveBackground/useStageDriver';
import { MuseumNotice } from '@/ui/Fallback/MuseumNotice';
import styles from '@/portfolio2d/Portfolio2D.module.css';

const InteractiveBackground = dynamic(() => import('@/portfolio2d/components/background/InteractiveBackground/InteractiveBackground'), { ssr: false });

/** Pointing at any door to the museum starts downloading it. */
const prefetchOnHover = (event) => event.target.closest?.('[data-cursor="ENTER 3D"], [data-cursor="TELEPORT"]') && prefetchMuseum();

/**
 * The 2D portfolio as a film in chapters: a fixed GPU shard field that
 * rebuilds into one sculpture per chapter, a cinema HUD in the corners, live
 * demos for the flagship projects. Same data as the 3D museum, with deep
 * links into it.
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
  const [draft, setDraft] = useState(null); // { id, subject } from a door, prefills the contact form

  const notify = useCallback((text) => setToast({ text, id: Date.now() }), []);
  const goTo3D = useCallback((id) => {
    if (!hasWebGL) return useBootStore.getState().setProblem('unsupported');
    prefetchMuseum(); // the arch wipe is a head start
    return setPortal(id ?? null);
  }, [hasWebGL]);
  const togglePalette = useCallback(() => setPaletteOpen((o) => !o), []);
  const openDoor = useCallback((subject) => {
    setDraft({ id: Date.now(), subject });
    scrollToTarget('#contact');
  }, []);
  const finishIntro = useCallback(() => {
    setIntroDone(true);
    ScrollTrigger.refresh();
  }, []);
  const actions = useMemo(
    () => ({ goTo3D, notify, introDone, openCase: setCaseId, openPalette: () => setPaletteOpen(true), skill, setSkillFilter: setSkill, draft, openDoor }),
    [goTo3D, notify, introDone, skill, draft, openDoor],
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
      <div ref={rootRef} className={styles.root} onPointerOver={prefetchOnHover} onFocus={prefetchOnHover}>
        {hasWebGL && <InteractiveBackground isTouch={isTouch} />}
        <SmoothScroll />
        <a href="#exhibits" className={styles.skip}>Skip to work</a>
        <Hud />
        <main className={styles.main}>
          <HeroSection hasWebGL={hasWebGL} />
          {PROJECT_CHAPTERS.map((c) => <ProjectChapter key={c.id} chapter={c} hasWebGL={hasWebGL} />)}
          <LevelSection />
          <LabSection hasWebGL={hasWebGL} />
          <JourneySection />
          <WorkSection />
          <DoorsSection />
          <ContactSection hasWebGL={hasWebGL} />
        </main>
        <ProjectCaseModal id={caseId} onChange={setCaseId} />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} hasWebGL={hasWebGL} />
        <MuseumNotice hasWebGL={hasWebGL} />
        <Toast message={toast} />
        <CustomCursor />
        <Preloader onDone={finishIntro} />
        {portal !== undefined && <ArchIris direction="close" onDone={enter} />}
      </div>
    </PortfolioContext.Provider>
  );
}
