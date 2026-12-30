// 원본 확인용: node tools/car-view.mjs <glb> <출력.webp>
import { load } from './car-src.mjs'; import { bake } from './car-bake.mjs';
const p = await load(process.argv[2]); const k = {}; for (const q of p) (k[q.kind] ||= new Set()).add(q.name.replace(/\.\d+$/, '')); for (const [a, b] of Object.entries(k)) console.log(' ', a, [...b].join(', ').slice(0, 260)); await bake(p).save(process.argv[3]);
