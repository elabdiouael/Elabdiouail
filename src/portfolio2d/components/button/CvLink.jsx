'use client';

import { INTERACTION_CONFIG } from '@/config/interaction.config';
import { PROFILE } from '@/data/cv';
import { useFileExists } from '@/ui/Inspect/useFileExists';

/** "Download CV" when /cv/cv.pdf is published, otherwise a prefilled email request. */
export function CvLink({ className, children = 'Download CV ↓', tabIndex }) {
  const { pdfUrl } = INTERACTION_CONFIG.cv;
  const exists = useFileExists(pdfUrl);
  if (exists) {
    return <a href={pdfUrl} className={className} download data-cursor="DOWNLOAD" tabIndex={tabIndex}>{children}</a>;
  }
  return (
    <a href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('CV request')}`} className={className} data-cursor="REQUEST CV" tabIndex={tabIndex}>
      Request CV by email →
    </a>
  );
}
