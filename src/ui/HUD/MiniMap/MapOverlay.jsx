'use client';

import { useEffect, useRef, useState } from 'react';
import { PLAYER_CONFIG } from '@/config/player.config';
import { getExhibitById } from '@/data/exhibitRegistry';
import { requestGalleryPointerLock } from '@/lib/pointerLock';
import { requestExhibitTeleport, requestTeleport } from '@/lib/teleport';
import { useGameStore } from '@/store/useGameStore';
import { useMapStore } from '@/store/useMapStore';
import { MapPlan } from '@/ui/HUD/MiniMap/MapPlan';
import styles from '@/ui/HUD/MiniMap/MapOverlay.module.css';

const ROOMS = Object.entries(PLAYER_CONFIG.teleports);

/** Leaves the map and walks on: resume explore and re-lock the cursor (same click gesture). */
function travel() {
  useMapStore.getState().closeMap();
  useGameStore.getState().resume();
  requestGalleryPointerLock();
}

/**
 * Full-screen museum map (N): live position, every exhibit as a pin, quick
 * room jumps. Picking a pin teleports in front of that exhibit, facing it.
 */
export function MapOverlay() {
  const open = useMapStore((s) => s.open);
  const phase = useGameStore((s) => s.phase);
  const [hovered, setHovered] = useState(null);
  const closeRef = useRef(null);
  const visible = open && phase === 'paused';

  useEffect(() => {
    if (!visible) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.code === 'Escape' || e.code === 'KeyN') {
        e.preventDefault();
        e.stopPropagation();
        useMapStore.getState().closeMap();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [visible]);

  if (!visible) return null;

  const pickExhibit = (id) => requestExhibitTeleport(id) && travel();
  const pickRoom = (name) => (requestTeleport(name), travel());
  const focus = getExhibitById(hovered);

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-labelledby="museum-map-title">
      <div className={styles.sheet}>
        <header className={styles.sheetHead}>
          <div>
            <span className={styles.eyebrow}>Wayfinding</span>
            <h2 id="museum-map-title" className={styles.title}>Museum map</h2>
          </div>
          <button ref={closeRef} type="button" className={styles.close} onClick={() => useMapStore.getState().closeMap()}>
            Close <kbd>N</kbd>
          </button>
        </header>
        <div className={styles.overlayPlan}>
          <MapPlan variant="overlay" onPick={pickExhibit} onHover={setHovered} hoveredId={hovered} />
        </div>
        <p className={styles.caption} aria-live="polite">
          {focus ? (
            <>
              <strong>{focus.title}</strong>
              {focus.subtitle ? ` · ${focus.subtitle}` : ''}
            </>
          ) : (
            'Pick a pin to stand in front of an exhibit, or jump to a room.'
          )}
        </p>
        <div className={styles.rooms}>
          {ROOMS.map(([name, room]) => (
            <button key={name} type="button" className={styles.room} onClick={() => pickRoom(name)}>
              {room.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
