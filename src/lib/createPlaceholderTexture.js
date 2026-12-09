import * as THREE from 'three';
import { INTERACTION_CONFIG } from '@/config/interaction.config';

/**
 * Editorial placard canvas. `pixelScale` renders at a higher backing
 * resolution (crisp high-DPI typography) while keeping the same layout units.
 */
export function createPlaceholderTexture(project, { pixelScale = 1, anisotropy = 4 } = {}) {
  if (typeof document === 'undefined') return null;

  const { width, height } = INTERACTION_CONFIG.placeholderTexture;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * pixelScale);
  canvas.height = Math.round(height * pixelScale);

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.scale(pixelScale, pixelScale);

  const accent = project.accentColor || '#1e3a8a';

  // Warm museum archival paper ground
  ctx.fillStyle = '#f8f6f0';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid Hairlines
  ctx.strokeStyle = 'rgba(23, 25, 28, 0.06)';
  ctx.lineWidth = 1;
  ctx.strokeRect(44, 44, width - 88, height - 88);

  ctx.beginPath();
  ctx.moveTo(44, height - 132);
  ctx.lineTo(width - 44, height - 132);
  ctx.stroke();

  // Architectural geometric composition on right side
  ctx.save();
  ctx.fillStyle = accent;
  ctx.globalAlpha = 0.12;
  ctx.fillRect(width - 370, 84, 286, 316);

  ctx.globalAlpha = 0.92;
  ctx.fillRect(width - 310, 128, 184, 228);

  ctx.fillStyle = '#f8f6f0';
  ctx.beginPath();
  ctx.arc(width - 218, 242, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Accent bar + category metadata
  ctx.fillStyle = accent;
  ctx.fillRect(82, 96, 48, 5);

  ctx.fillStyle = '#5a6069';
  ctx.font = '600 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const eyebrow = `${(project.category || 'EXHIBIT').toUpperCase()}  ·  ${project.year || ''}`;
  ctx.fillText(eyebrow, 82, 142);

  // Interactive prompt badge in top-right header
  ctx.save();
  ctx.fillStyle = accent;
  ctx.font = '600 18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(
    project.videoUrl ? 'FOCUS TO PREVIEW' : 'STATIC ARCHIVE',
    width - 82,
    142
  );
  ctx.restore();

  // Project Title
  ctx.fillStyle = '#17191c';
  ctx.font = '600 56px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(project.title || 'Untitled Exhibit', 80, 232, width - 430);

  // Tech stack editorial caption across full footer width
  const stackLine = Array.isArray(project.techStack)
    ? project.techStack.join('   /   ')
    : '';
  ctx.fillStyle = '#4a5058';
  ctx.font = '500 20px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(stackLine, 82, height - 76, width - 164);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;

  return texture;
}
