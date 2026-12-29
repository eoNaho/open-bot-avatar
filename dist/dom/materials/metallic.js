import { renderSmooth } from '../smooth/renderer.js';
/** Opt-in metallic finish: anodized chrome/statuette look with crisp studio reflections. Shares the smooth renderer. */
export const metallic = {
    id: 'metallic',
    margin: 4,
    render: (...args) => renderSmooth(...args, 'metallic'),
};
//# sourceMappingURL=metallic.js.map