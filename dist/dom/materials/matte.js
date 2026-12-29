import { renderSmooth } from '../smooth/renderer.js';
/** Opt-in matte finish: the smooth body without its sheen, with a fine grain like clay. Shares the smooth renderer. */
export const matte = {
    id: 'matte',
    margin: 2,
    render: (...args) => renderSmooth(...args, 0),
};
//# sourceMappingURL=matte.js.map