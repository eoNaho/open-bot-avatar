import { renderSmooth } from '../smooth/renderer.js';
/** Opt-in drawn finish: a pale flat fill, a darker outline and one soft shade, like an illustration. Shares the smooth renderer. */
export const drawn = {
    id: 'drawn',
    margin: 4,
    render: (...args) => renderSmooth(...args, 'drawn'),
};
//# sourceMappingURL=drawn.js.map