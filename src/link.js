// 온라인 서버(server/)와의 웹소켓 통로. 방장은 연결 하나로 모든 참가자와 이야기하고, 참가자는 방장하고만 이야기한다.
const TEXT = 0, BIN = 1, OPEN = 2, CLOSE = 3, SYNC = 4, ALL = 255, enc = new TextEncoder(), dec = new TextDecoder();
const env = import.meta.env || {}, URL0 = env.VITE_SERVER || (env.DEV ? `ws://${location.hostname}:8787` : ''), WHY = { 4404: 'none', 4405: 'away', 4409: 'taken', 4429: 'full' };
const nap = (t) => new Promise((r) => setTimeout(r, t));
export const server = { url: URL0 };
async function dial(code, q) { // 접속 자체가 실패하면 두 번까지 다시 건다
  for (let i = 0; ; i++) { try { return await dial1(code, q); } catch (e) { if (e.message !== 'server' || i > 1) throw e; await nap(500 + i * 700); } }
}
function dial1(code, q) { // 서버가 받아들일 때까지 기다린다. 거절 이유는 닫힘 코드로 온다
  if (!server.url) return Promise.reject(new Error('off')); return new Promise((ok, no) => {
    const ws = new WebSocket(`${server.url}/r/${code}?${q}`), to = setTimeout(() => { no(new Error('server')); ws.close(); }, 6000); ws.binaryType = 'arraybuffer';
    ws.onclose = (e) => { clearTimeout(to); no(new Error(WHY[e.code] || 'server')); }; const go = () => { clearTimeout(to); ok(ws); };
    if (q.startsWith('as=host')) ws.onmessage = (e) => { ws.first = new Uint8Array(e.data); go(); }; else ws.onopen = () => setTimeout(() => ws.readyState === 1 && go(), 60); // 거절이면 바로 닫힌다
  });
}
class Pipe { // 방장 쪽에서 본 참가자 하나
  constructor(link, cid) { this.link = link; this.cid = cid; this.open = true; this.ev = {}; }
  on(k, f) { this.ev[k] = f; }
  send(d) { if (this.open) this.link.put(this.cid, d); }
  end() { if (!this.open) return; this.open = false; this.link.pipes.delete(this.cid); this.ev.close?.(); }
  close() { if (this.open) this.link.raw(this.cid, CLOSE); this.end(); }
}
export class HostLink {
  constructor(code, onPipe, onLost) { this.code = code; this.onPipe = onPipe; this.onLost = onLost; this.pipes = new Map(); this.wait = []; this.key = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join(''); }
  async open() { const ws = await dial(this.code, 'as=host&k=' + this.key); if (this.dead) { ws.close(1000); return this; } this.ws = ws; this.take(ws.first); ws.onmessage = (e) => this.take(new Uint8Array(e.data)); ws.onclose = () => { if (this.ws === ws) this.again(); }; for (const b of this.wait.splice(0)) ws.send(b); return this; }
  async again() { // 휴대폰에서 다른 앱에 다녀오면 끊기므로 서버가 방을 붙잡아 두는 동안 다시 붙는다
    this.ws = null; const t0 = Date.now(); while (!this.dead && Date.now() - t0 < 45000) { try { await this.open(); return; } catch (e) { if (e.message === 'taken') break; await nap(1200); } } if (!this.dead) { this.close(); this.onLost?.(); }
  }
  take(b) {
    if (!(b instanceof Uint8Array) || b.length < 2) return; const cid = b[0], k = b[1], p = this.pipes.get(cid);
    if (k === OPEN) { p?.end(); const n = new Pipe(this, cid); this.pipes.set(cid, n); this.onPipe(n); } else if (k === CLOSE) p?.end(); else if (k === SYNC) { const S = new Set(b.subarray(2)); for (const q of [...this.pipes.values()]) if (!S.has(q.cid)) q.end(); for (const c of S) if (!this.pipes.has(c)) this.raw(c, CLOSE); } else if (p) p.ev.data?.(k === TEXT ? dec.decode(b.subarray(2)) : b.slice(2).buffer);
  }
  raw(cid, kind, body = new Uint8Array(0)) { const o = new Uint8Array(2 + body.length); o[0] = cid; o[1] = kind; o.set(body, 2); if (this.ws?.readyState === 1) { if (kind !== BIN || this.ws.bufferedAmount < 60000) this.ws.send(o); } else if (kind !== BIN && this.wait.length < 200) this.wait.push(o); }
  put(cid, d) { if (typeof d === 'string') this.raw(cid, TEXT, enc.encode(d)); else this.raw(cid, BIN, new Uint8Array(d)); }
  cast(d) { this.put(ALL, d); }
  close() { this.dead = true; const w = this.ws; this.ws = null; for (const p of [...this.pipes.values()]) p.end(); w?.close(1000); }
}
// 참가자 통로. 방장이 잠깐 자리를 비웠으면 돌아올 때까지 두드린다
export async function joinLink(code, onAway, stopped) {
  for (const t0 = Date.now(); ;) {
    try { const ws = await dial(code, 'as=join'), ev = {}; const c = { get open() { return ws.readyState === 1; }, on: (k, f) => { ev[k] = f; }, send: (d) => { if (ws.readyState === 1 && (typeof d === 'string' || ws.bufferedAmount < 60000)) ws.send(d); }, close: () => ws.close(1000) }; ws.onmessage = (e) => ev.data?.(e.data); ws.onclose = () => ev.close?.(); return c; } catch (e) { if (e.message !== 'away' || !onAway || Date.now() - t0 > 45000 || stopped()) throw e; onAway(); await nap(1500); }
  }
}
