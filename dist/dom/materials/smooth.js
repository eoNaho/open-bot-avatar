import { renderSmooth } from '../smooth/renderer.js';
/** Opt-in smooth finish: a solid, softly lit body. No WebGL context is created until the first render. */
export const smooth = {
    id: 'smooth',
    margin: 2,
    render: (...args) => renderSmooth(...args),
};
//# sourceMappingURL=smooth.js.map