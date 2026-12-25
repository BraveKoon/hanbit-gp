import * as THREE from 'three';
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function canvas(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
export function ctex(w, h, fn, o = {}) { const t = new THREE.CanvasTexture(canvas(w, h, fn)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
// 타일링되는 다중 옥타브 노이즈 (R 거친 / G 중간 / B 고운 / A 흰색 입자)
export function noiseTexture(S = 512) {
  const r = rng(7), oct = (p) => { const g = new Float32Array(p * p).map(() => r()); return (x, y) => { const fx = x / S * p, fy = y / S * p, i = Math.floor(fx), j = Math.floor(fy); let u = fx - i, v = fy - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a = g[(j % p) * p + i % p], b = g[(j % p) * p + (i + 1) % p], c = g[((j + 1) % p) * p + i % p], d = g[((j + 1) % p) * p + (i + 1) % p]; return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v; }; };
  const o = [4, 8, 16, 32, 64, 128, 256].map(oct), D = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = o.map((f) => f(x, y)), i = (y * S + x) * 4; D[i] = 255 * (v[0] * .5 + v[1] * .27 + v[2] * .15 + v[3] * .08); D[i + 1] = 255 * (v[2] * .45 + v[3] * .3 + v[4] * .25); D[i + 2] = 255 * (v[4] * .3 + v[5] * .4 + v[6] * .3); D[i + 3] = 255 * r(); }
  const t = new THREE.DataTexture(D, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
export function patch(mat, uniforms, { vp = '', v = '', fp = '', color = '', rough = '', normal = '', emissive = '' }) {
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + vp).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + v);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + fp).replace('#include <color_fragment>', '#include <color_fragment>\n' + color)
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + rough).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + normal).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + emissive);
  };
  mat.customProgramCacheKey = () => vp + v + fp + color + rough + normal + emissive; return mat;
}
