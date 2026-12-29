/**
 * The smooth renderer: draws a body as one solid, softly lit surface with the eyes seated in it.
 * Every smooth avatar on the page shares one WebGL2 context (browsers allow only a handful), which
 * renders one avatar at a time into its own canvas; the 2D painter copies that image into the
 * avatar's canvas (see paint.ts), under the ribbons and marks it draws itself.
 *
 * It draws the same mesh as the fluffy body (see fluffy/mesh.ts), without the pile: one draw a
 * frame. Meshes are built once per shape and kept on the GPU while their avatars keep painting.
 */
import type { SurfaceEye, ViewBasis } from '../../render.ts';
import { type MaterialShape } from '../materials/shape.ts';
/** The colors of a body and the eyes set into it (none for a state mark). */
export interface SmoothLook {
    /** Body color, any CSS color. */
    color: string;
    /** Eye color, any CSS color. */
    ink: string;
    /** Up to two eyes, left first. */
    eyes: SurfaceEye[];
}
/** A rendered body. It lasts until the next render: draw or copy it at once. */
export interface SmoothImage {
    /** The renderer's canvas, which may be larger than the image. */
    canvas: HTMLCanvasElement;
    /** The image's square in the canvas, pixels: `size` to the right of and below (x, y). */
    x: number;
    y: number;
    size: number;
    /** The square the image covers, viewBox units: `radius` to each side of (cx, cy). */
    cx: number;
    cy: number;
    radius: number;
}
/**
 * How the surface is finished: 1 is a satin sheen, 0 a matte, grained surface like clay,
 * 'drawn' a flat fill with a darker outline, 'metallic' anodized chrome, and 'holographic'
 * pearlescent iridescence.
 */
export type Sheen = 0 | 1 | 'drawn' | 'metallic' | 'holographic';
/**
 * Render `shape` under `view` at `scale` pixels per viewBox unit. Null where smooth can't be
 * drawn (no WebGL2, or its context is lost): the caller paints flat instead.
 */
export declare function renderSmooth(shape: MaterialShape, view: ViewBasis, look: SmoothLook, scale: number, sheen?: Sheen): SmoothImage | null;
//# sourceMappingURL=renderer.d.ts.map