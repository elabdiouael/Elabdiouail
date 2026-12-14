'use client';

import { useMemo, useState } from 'react';
import styles from '@/portfolio2d/components/table/SkillMatrixTable.module.css';

const COLUMNS = [
  { key: 'skill', label: 'Skill', text: true },
  { key: 'pillar', label: 'Pillar', text: true, wide: true },
  { key: 'level', label: 'Level' },
  { key: 'years', label: 'Years' },
  { key: 'projects', label: 'Projects' },
];

/**
 * Sortable, searchable skill matrix. Click a header to sort (again to flip),
 * type to filter, click a skill to light up the projects that use it.
 */
export function SkillMatrixTable({ rows, accentOf, onPick }) {
  const [sort, setSort] = useState({ key: 'level', dir: -1 });
  const [query, setQuery] = useState('');

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? rows.filter((r) => `${r.skill} ${r.pillar} ${r.tier.label}`.toLowerCase().includes(q)) : rows;
    const col = COLUMNS.find((c) => c.key === sort.key);
    return [...list].sort((a, b) => (col.text ? a[sort.key].localeCompare(b[sort.key]) : a[sort.key] - b[sort.key]) * sort.dir);
  }, [rows, query, sort]);

  const toggle = (key) => setSort((s) => (s.key === key ? { key, dir: -s.dir } : { key, dir: COLUMNS.find((c) => c.key === key).text ? 1 : -1 }));

  return (
    <div className={styles.wrap}>
      <label className={styles.search}>
        <span>Search the matrix</span>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. Spring, Expert, 3D" />
      </label>
      <div className={styles.scroll} data-lenis-prevent>
        <table className={styles.table}>
          <caption className={styles.caption}>{shown.length} of {rows.length} skills</caption>
          <thead>
            <tr>
              {COLUMNS.map((c) => (
                <th key={c.key} scope="col" className={c.wide ? styles.wide : undefined} aria-sort={sort.key === c.key ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}>
                  <button type="button" onClick={() => toggle(c.key)}>
                    {c.label}<span aria-hidden="true" className={styles.arrow}>{sort.key === c.key ? (sort.dir > 0 ? '↑' : '↓') : '↕'}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.skill} style={{ '--accent': accentOf(r.pillar) }}>
                <th scope="row">
                  <button type="button" className={styles.skill} onClick={() => onPick(r.skill)} data-cursor="FILTER">{r.skill}</button>
                </th>
                <td className={styles.wide}>{r.pillar}</td>
                <td>
                  <span className={styles.meter}>
                    <span className={styles.bar}><span style={{ width: `${r.level}%` }} /></span>
                    <span className={styles.num}>{r.level}</span>
                    <span className={styles.tier} data-tier={r.tier.id}>{r.tier.label}</span>
                  </span>
                </td>
                <td className={styles.num}>{r.years}</td>
                <td className={styles.num}>{r.projects}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!shown.length && <p className={styles.empty}>No skill matches “{query}”. <button type="button" onClick={() => setQuery('')}>Clear search</button></p>}
      </div>
    </div>
  );
}
