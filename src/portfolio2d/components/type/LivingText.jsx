'use client';

import { Fragment, useEffect, useMemo, useRef } from 'react';
import { spell } from '@/portfolio2d/components/type/spell';
import styles from '@/portfolio2d/components/type/LivingText.module.css';

/**
 * A headline that never stands still: its letters fly in one by one (as --p2-lay goes from 0 to 1), then
 * float, each on its own, while a wave of the world's colour runs through them. They rest while they are
 * off the screen. Screen readers get the plain words.
 */
export function LivingText({ children }) {
  const ref = useRef(null);
  const words = useMemo(() => spell(children), [children]);

  useEffect(() => {
    const el = ref.current;
    const eye = new IntersectionObserver(([entry]) => el.toggleAttribute('data-awake', entry.isIntersecting));
    eye.observe(el);
    return () => eye.disconnect();
  }, []);

  return (
    <>
      <span className="srOnly">{children}</span>
      <span ref={ref} className={styles.text} style={{ '--n': words.flat().length }} aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={word[0]?.at ?? w}>
            {w > 0 && ' '}
            <span className={styles.word}>
              {word.map(({ letter, at }) => <span key={at} className={styles.letter} style={{ '--i': at }}><i>{letter}</i></span>)}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
