import { renderSmooth } from '../smooth/renderer.js';
/** Opt-in holographic finish: pearlescent thin-film iridescence over the tinted body. Shares the smooth renderer. */
export const holographic = {
    id: 'holographic',
    margin: 4,
    render: (...args) => renderSmooth(...args, 'holographic'),
};
//# sourceMappingURL=holographic.js.map