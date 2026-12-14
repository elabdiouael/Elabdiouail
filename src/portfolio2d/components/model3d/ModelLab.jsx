'use client';

import dynamic from 'next/dynamic';
import { useCallback, useRef, useState } from 'react';
import { PORTFOLIO2D_CONFIG } from '@/config/portfolio2d.config';
import { SegmentedControl } from '@/portfolio2d/components/button/SegmentedControl';
import { ColorSwatches } from '@/portfolio2d/components/model3d/controls/ColorSwatches';
import { ModelPicker } from '@/portfolio2d/components/model3d/controls/ModelPicker';
import { RangeControl } from '@/portfolio2d/components/model3d/controls/RangeControl';
import { ToggleControl } from '@/portfolio2d/components/model3d/controls/ToggleControl';
import { useInView } from '@/portfolio2d/hooks/useInView';
import styles from '@/portfolio2d/components/model3d/ModelLab.module.css';

const LabCanvas = dynamic(() => import('@/portfolio2d/components/model3d/LabCanvas').then((m) => m.LabCanvas), { ssr: false });
const { lab } = PORTFOLIO2D_CONFIG;
const FINISHES = Object.entries(lab.finishes).map(([value, f]) => ({ value, label: f.label }));
const DEFAULTS = { color: null, finish: 'glaze', wireframe: false, explode: 0, autoRotate: true, light: lab.lightDefaultDeg, zoom: false };

/**
 * Interactive 3D lab: pick a model, orbit it, re-glaze it, explode it,
 * swing the light around and save a PNG. The canvas only renders while on
 * screen; wheel-zoom unlocks after a click so the page keeps scrolling.
 */
export function ModelLab({ hasWebGL, notify }) {
  const viewport = useRef(null);
  const controls = useRef(null);
  const getter = useRef(null);
  const active = useInView(viewport, { rootMargin: '80px' });
  const [modelId, setModelId] = useState(lab.models[0].id);
  const [s, setS] = useState(DEFAULTS);
  const set = (k) => (v) => setS((o) => ({ ...o, [k]: v }));
  const model = lab.models.find((m) => m.id === modelId);
  const onReady = useCallback((get) => { getter.current = get; }, []);

  const snapshot = () => {
    const state = getter.current?.();
    if (!state) return;
    state.gl.render(state.scene, state.camera);
    const a = document.createElement('a');
    a.href = state.gl.domElement.toDataURL('image/png');
    a.download = `ouael-lab-${model.id}.png`;
    a.click();
    notify?.('Snapshot saved');
  };
  const reset = () => {
    controls.current?.reset();
    setS(DEFAULTS);
  };

  return (
    <div className={styles.lab}>
      <ModelPicker models={lab.models} value={modelId} onChange={setModelId} />
      <div className={styles.body}>
        <div
          ref={viewport}
          className={styles.viewport}
          data-lenis-prevent={s.zoom || undefined}
          data-cursor="DRAG 3D"
          onPointerDown={() => !s.zoom && set('zoom')(true)}
          onPointerLeave={() => s.zoom && set('zoom')(false)}
        >
          {hasWebGL ? <LabCanvas model={model} settings={s} active={active} controlsRef={controls} onReady={onReady} /> : <p className={styles.noGl}>This lab needs WebGL.</p>}
          <div className={styles.hud} aria-hidden="true">
            <span>{model.label}</span>
            <span>{s.zoom ? 'Drag to orbit · scroll to zoom' : 'Drag to orbit · click to unlock zoom'}</span>
          </div>
        </div>
        <div className={styles.panel}>
          <ColorSwatches swatches={lab.swatches} value={s.color} onChange={set('color')} />
          <div className={styles.row}>
            <span className={styles.label}>Finish</span>
            <SegmentedControl label="Finish" options={FINISHES} value={s.finish} onChange={set('finish')} size="sm" />
          </div>
          <RangeControl label="Explode" value={s.explode} min={0} max={1} step={0.01} onChange={set('explode')} format={(v) => `${Math.round(v * 100)}%`} />
          <RangeControl label="Light angle" value={s.light} min={0} max={360} step={1} onChange={set('light')} format={(v) => `${v}°`} />
          <div className={styles.toggles}>
            <ToggleControl label="Auto-rotate" checked={s.autoRotate} onChange={set('autoRotate')} />
            <ToggleControl label="Wireframe" checked={s.wireframe} onChange={set('wireframe')} />
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.action} onClick={reset}>Reset view</button>
            <button type="button" className={`${styles.action} ${styles.primary}`} onClick={snapshot} disabled={!hasWebGL}>Save PNG</button>
          </div>
        </div>
      </div>
    </div>
  );
}
