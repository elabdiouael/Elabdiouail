'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { lockScroll } from '@/portfolio2d/motion/scrollBus';
import { usePortfolio } from '@/portfolio2d/context';
import { buildCommands, fuzzyScore } from '@/portfolio2d/components/navigation/paletteCommands';
import styles from '@/portfolio2d/components/navigation/CommandPalette.module.css';

/** ⌘K / Ctrl+K command palette: fuzzy filter, ↑/↓ to move, Enter to run, Esc to close. */
export function CommandPalette({ open, onClose, hasWebGL }) {
  const actions = usePortfolio();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const commands = useMemo(() => buildCommands({ ...actions, hasWebGL }), [actions, hasWebGL]);

  const results = useMemo(() => {
    const scored = commands.map((c) => ({ c, s: Math.max(fuzzyScore(query, c.label), fuzzyScore(query, `${c.group} ${c.label}`) - 5) }));
    return scored.filter((r) => r.s >= 0).sort((a, b) => (query ? b.s - a.s : 0)).map((r) => r.c);
  }, [commands, query]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.activeElement;
    inputRef.current?.focus();
    lockScroll(true);
    return () => {
      lockScroll(false);
      previous?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  if (!open) return null;

  const run = (cmd) => {
    onClose();
    setQuery('');
    setIndex(0);
    cmd?.run();
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') setIndex((i) => Math.min(results.length - 1, i + 1));
    else if (e.key === 'ArrowUp') setIndex((i) => Math.max(0, i - 1));
    else if (e.key === 'Enter') run(results[index]);
    else if (e.key === 'Escape') onClose();
    else return;
    e.preventDefault();
  };

  return (
    <div className={styles.backdrop} data-lenis-prevent onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-label="Command palette">
        <input
          ref={inputRef}
          className={styles.input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={onKey}
          placeholder="Search sections, projects, rooms, actions…"
          role="combobox"
          aria-expanded="true"
          aria-controls="p2-palette-list"
          aria-activedescendant={results[index] ? `p2-cmd-${index}` : undefined}
        />
        <ul ref={listRef} id="p2-palette-list" className={styles.list} role="listbox">
          {results.map((c, i) => (
            <li
              key={`${c.group}-${c.label}`}
              id={`p2-cmd-${i}`}
              role="option"
              aria-selected={i === index}
              className={styles.item}
              onMouseEnter={() => setIndex(i)}
              onClick={() => run(c)}
            >
              {(i === 0 || results[i - 1].group !== c.group) && <span className={styles.group}>{c.group}</span>}
              <span className={styles.row}>
                <span className={styles.label}>{c.label}</span>
                {c.hint && <span className={styles.hint}>{c.hint}</span>}
              </span>
            </li>
          ))}
          {!results.length && <li className={styles.empty}>No match — try “cinema”, “night” or “cv”.</li>}
        </ul>
        <div className={styles.footer} aria-hidden="true">
          <span>↑ ↓ move</span><span>↵ run</span><span>esc close</span>
        </div>
      </div>
    </div>
  );
}
