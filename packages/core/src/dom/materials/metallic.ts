import { renderSmooth } from '../smooth/renderer.ts';
import type { CanvasMaterial } from './material.ts';

/** Opt-in metallic finish: anodized chrome/statuette look with crisp studio reflections. Shares the smooth renderer. */
export const metallic: CanvasMaterial = {
  id: 'metallic',
  margin: 4,
  render: (...args) => renderSmooth(...args, 'metallic'),
};
