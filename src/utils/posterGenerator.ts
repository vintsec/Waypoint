import { Place } from '../types';

export function generatePosterSVG(dest: Place, isWide: boolean = false): string {
  const palettes: Record<string, { bg1: string; bg2: string; accent: string; secondary: string }> = {
    'trek': { bg1: '#162822', bg2: '#0F1916', accent: '#00E054', secondary: '#40BCF4' },
    'museum': { bg1: '#281F18', bg2: '#171310', accent: '#FF8000', secondary: '#F2CC8F' },
    'landmark': { bg1: '#2A1D24', bg2: '#171115', accent: '#FF8000', secondary: '#00E054' },
    'park': { bg1: '#15252B', bg2: '#0E171B', accent: '#40BCF4', secondary: '#00E054' },
    'getaway': { bg1: '#162822', bg2: '#0F1916', accent: '#00E054', secondary: '#40BCF4' }
  };
  const p = palettes[dest.category] || palettes['trek'];
  const w = isWide ? 800 : 400;
  const h = isWide ? 340 : 520;
  const hash = dest.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const sunX = 120 + (hash % (w - 240));
  const sunY = isWide ? 95 : 145;

  let silhouette = '';
  if (dest.category === 'trek' || dest.category === 'park' || dest.category === 'getaway') {
    silhouette = `
      <path d="M0 ${h} L0 ${h*0.62} L${w*0.22} ${h*0.36} L${w*0.42} ${h*0.54} L${w*0.68} ${h*0.28} L${w*0.88} ${h*0.48} L${w} ${h*0.38} L${w} ${h} Z" fill="${p.bg2}" opacity="0.85"/>
      <path d="M0 ${h} L0 ${h*0.72} L${w*0.3} ${h*0.48} L${w*0.55} ${h*0.64} L${w*0.82} ${h*0.42} L${w} ${h*0.58} L${w} ${h} Z" fill="#0B0E11"/>
      <path d="M${w*0.1} ${h*0.82} Q${w*0.45} ${h*0.68} ${w*0.9} ${h*0.85}" stroke="${p.accent}" stroke-width="1.5" fill="none" opacity="0.35" stroke-dasharray="4 4"/>
    `;
  } else if (dest.category === 'museum') {
    silhouette = `
      <rect x="${w*0.18}" y="${h*0.46}" width="${w*0.64}" height="${h*0.44}" fill="#0B0E11"/>
      <path d="M${w*0.32} ${h*0.46} Q${w*0.5} ${h*0.22} ${w*0.68} ${h*0.46} Z" fill="${p.bg2}"/>
      <polygon points="${w*0.14},${h*0.46} ${w*0.5},${h*0.34} ${w*0.86},${h*0.46}" fill="${p.accent}" opacity="0.25"/>
      <g fill="${p.accent}" opacity="0.22">
        <rect x="${w*0.24}" y="${h*0.48}" width="10" height="${h*0.36}"/>
        <rect x="${w*0.36}" y="${h*0.48}" width="10" height="${h*0.36}"/>
        <rect x="${w*0.48}" y="${h*0.48}" width="10" height="${h*0.36}"/>
        <rect x="${w*0.60}" y="${h*0.48}" width="10" height="${h*0.36}"/>
        <rect x="${w*0.72}" y="${h*0.48}" width="10" height="${h*0.36}"/>
      </g>
    `;
  } else {
    silhouette = `
      <path d="M${w*0.25} ${h} L${w*0.35} ${h*0.35} L${w*0.5} ${h*0.22} L${w*0.65} ${h*0.35} L${w*0.75} ${h} Z" fill="#0B0E11"/>
      <path d="M${w*0.08} ${h} L${w*0.14} ${h*0.52} L${w*0.26} ${h*0.52} L${w*0.32} ${h} Z" fill="${p.bg2}"/>
      <path d="M${w*0.68} ${h} L${w*0.74} ${h*0.52} L${w*0.86} ${h*0.52} L${w*0.92} ${h} Z" fill="${p.bg2}"/>
      <circle cx="${w*0.5}" cy="${h*0.48}" r="${isWide ? 24 : 18}" fill="${p.accent}" opacity="0.22"/>
    `;
  }

  return `
    <svg viewBox="0 0 ${w} ${h}" class="w-full h-full object-cover block" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad-${dest.id}-${isWide ? 'w' : 'p'}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${p.bg1}"/>
          <stop offset="100%" stop-color="${p.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#grad-${dest.id}-${isWide ? 'w' : 'p'})"/>
      <circle cx="${sunX}" cy="${sunY}" r="${isWide ? 55 : 42}" fill="${p.accent}" opacity="0.16"/>
      <circle cx="${sunX}" cy="${sunY}" r="${isWide ? 95 : 75}" stroke="${p.secondary}" stroke-width="1" fill="none" opacity="0.14"/>
      <circle cx="${sunX}" cy="${sunY}" r="${isWide ? 140 : 115}" stroke="${p.accent}" stroke-width="1" fill="none" opacity="0.1" stroke-dasharray="6 6"/>
      ${silhouette}
    </svg>
  `;
}
