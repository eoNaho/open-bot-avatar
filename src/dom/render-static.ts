/**
 * Direct headless static rendering for avatars (no DOM mounting, no observers,
 * no requestAnimationFrame polling). Useful for generating cached thumbnails
 * or exporting WebP/PNG blobs of WebGL2 materials in one synchronous draw.
 */
import { avatarExtent, avatarFrame, DEFAULT_COLOR, DEFAULT_EYE_COLOR, preparedVolume } from '../render.ts';
import type { AvatarDefinition, AvatarMood, AvatarState } from '../types.ts';
import type { AvatarStateDefinition } from '../motion.ts';
import type { AvatarMaterial } from './materials/material.ts';
import { canvasSupported, paintCanvas, releaseCanvas, type CanvasSurface } from './paint.ts';

export interface StaticAvatarOptions {
  definition: AvatarDefinition;
  /** Output width and height in pixels (default 256, clamped 32..1024). */
  size?: number;
  /** Body color: #rgb, #rrggbb, or CSS color. */
  color?: string;
  /** Eye color: #rgb, #rrggbb, or CSS color. */
  eyeColor?: string;
  /** Body finish: 'flat' (default) or an imported material object. */
  material?: AvatarMaterial;
  /** Volume amount 0..14 (default 6). */
  depth?: number;
  state?: AvatarState | AvatarStateDefinition;
  mood?: AvatarMood;
  lookAt?: { x: number; y: number } | null;
  view?: { yaw: number; pitch: number };
}

export interface StaticAvatarBlobOptions extends StaticAvatarOptions {
  /** Preferred MIME type (default 'image/webp', automatically falls back to 'image/png'). */
  type?: 'image/webp' | 'image/png';
  /** Encoder quality 0..1 for lossy formats like WebP (default 0.92). */
  quality?: number;
}

/**
 * Synchronously paints a single static pose of an avatar into a detached
 * square `<canvas>` of exact pixel dimensions `size × size` (mapping the
 * 0..100 viewBox cleanly to the output canvas). Returns null if canvas is
 * unavailable.
 */
export function renderAvatarCanvas(options: StaticAvatarOptions): HTMLCanvasElement | null {
  if (!canvasSupported()) return null;

  const size = Math.max(32, Math.min(1024, Math.round(options.size ?? 256)));
  const color = options.color ?? DEFAULT_COLOR;
  const eyeColor = options.eyeColor ?? DEFAULT_EYE_COLOR;
  const material = options.material ?? 'flat';
  const depth = options.depth;

  const frame = avatarFrame(options.definition, {
    color,
    eyeColor,
    depth,
    state: options.state ?? 'idle',
    mood: options.mood ?? 'neutral',
    gaze: options.lookAt ? { x: options.lookAt.x, y: options.lookAt.y, weight: 1 } : undefined,
    view: options.view,
    reducedMotion: true,
    time: 0,
  });

  const scratch = document.createElement('canvas');
  const scratchCtx = scratch.getContext('2d');
  if (!scratchCtx) return null;

  let cachedVol: ReturnType<typeof preparedVolume>['vol'] | undefined;
  const surface: CanvasSurface = {
    key: 'static',
    wrap: document.createElement('div'),
    canvas: scratch,
    ctx: scratchCtx,
    volume: depth === 0 ? null : () => (cachedVol ??= preparedVolume(options.definition, depth).vol),
    cap: avatarExtent(options.definition, depth),
    fit: null,
    layout: '',
    left: 0,
    top: 0,
    transform: '',
    promoted: false,
    painted: null,
  };

  // Normalize away devicePixelRatio so `paintCanvas` renders at exact `size` px.
  const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
  const cssSize = size / dpr;

  try {
    paintCanvas(surface, frame, cssSize, color, eyeColor, material);
    if (scratch.width === 0 || scratch.height === 0) return null;

    const out = document.createElement('canvas');
    out.width = size;
    out.height = size;
    const outCtx = out.getContext('2d');
    if (!outCtx) return null;

    // surface.left/top are in the same pixel coordinate space as `size` (viewBox 0..100 -> 0..size).
    outCtx.drawImage(scratch, surface.left, surface.top);
    return out;
  } finally {
    releaseCanvas(surface);
  }
}

function encodeCanvas(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

/**
 * Renders a static avatar synchronously and encodes it to a WebP (or PNG) Blob
 * without mounting any DOM nodes or waiting for animation frames.
 */
export async function renderAvatarBlob(options: StaticAvatarBlobOptions): Promise<Blob | null> {
  const canvas = renderAvatarCanvas(options);
  if (!canvas) return null;

  const preferred = options.type ?? 'image/webp';
  const quality = options.quality ?? 0.92;

  try {
    const primary = await encodeCanvas(canvas, preferred, quality);
    if (primary && primary.size > 0 && (preferred === 'image/png' || primary.type === preferred)) {
      return primary;
    }
    if (preferred !== 'image/png') {
      return await encodeCanvas(canvas, 'image/png');
    }
    return primary;
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}
