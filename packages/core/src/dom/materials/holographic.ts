import { renderSmooth } from '../smooth/renderer.ts';
import type { CanvasMaterial } from './material.ts';

/** Opt-in holographic finish: pearlescent thin-film iridescence over the tinted body. Shares the smooth renderer. */
export const holographic: CanvasMaterial = {
  id: 'holographic',
  margin: 4,
  render: (...args) => renderSmooth(...args, 'holographic'),
};
