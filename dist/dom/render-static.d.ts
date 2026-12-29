import type { AvatarDefinition, AvatarMood, AvatarState } from '../types.ts';
import type { AvatarStateDefinition } from '../motion.ts';
import type { AvatarMaterial } from './materials/material.ts';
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
    lookAt?: {
        x: number;
        y: number;
    } | null;
    view?: {
        yaw: number;
        pitch: number;
    };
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
export declare function renderAvatarCanvas(options: StaticAvatarOptions): HTMLCanvasElement | null;
/**
 * Renders a static avatar synchronously and encodes it to a WebP (or PNG) Blob
 * without mounting any DOM nodes or waiting for animation frames.
 */
export declare function renderAvatarBlob(options: StaticAvatarBlobOptions): Promise<Blob | null>;
//# sourceMappingURL=render-static.d.ts.map