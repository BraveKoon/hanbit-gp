// 한빛 GP 온라인 서버 (Cloudflare Workers + Durable Objects). 방 하나가 Durable Object 하나다.
// 서버는 방장과 참가자 사이에서 메시지를 전달만 하고, 경기 내용은 저장하지 않는다. 계정은 account.js에 있다.
// 방장에게 가는/방장이 보내는 프레임: [참가자 번호][종류][내용]. 참가자는 머리글 없이 그대로 주고받는다.
import { DurableObject } from 'cloudflare:workers';
import { account } from './account.js';
export { Account, Gate } from './account.js';
const TEXT = 0, BIN = 1, OPEN = 2, CLOSE = 3, SYNC = 4, ALL = 255;
const GRACE = 45000, SEATS = 10, RATE = 60; // 방장 재접속 대기(ms), 방장 외 접속 수, 접속마다 초당 메시지 수
const enc = new TextEncoder(), dec = new TextDecoder();
const frame = (cid, kind, body = new Uint8Array(0)) => { const o = new Uint8Array(2 + body.length); o[0] = cid; o[1] = kind; o.set(body, 2); return o; };

export default {
  async fetch(req, env) {
    const allow = (from) => env.ORIGINS.split(',').includes(from) || (env.DEV && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(from)), u = new URL(req.url), a = u.pathname.match(/^\/a\/([a-z]{3,10})$/); if (a) return account(req, env, a[1], allow);
    const m = u.pathname.match(/^\/r\/([A-Z0-9]{4,6})$/); if (!m) return new Response('hanbit-gp', { status: u.pathname === '/' ? 200 : 404 });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('websocket only', { status: 426 });
    if (!allow(req.headers.get('Origin') || '')) return new Response('forbidden', { status: 403 });
    return env.ROOM.get(env.ROOM.idFromName(m[1])).fetch(req);
  },
};

export class Room extends DurableObject {
  constructor(ctx, env) { super(ctx, env); this.rate = new WeakMap(); }
  live() { return this.ctx.getWebSockets().filter((w) => w.readyState === 1).map((w) => ({ w, a: w.deserializeAttachment() })).filter((x) => x.a); }
  host() { return this.live().find((x) => x.a.host); }
  async fetch(req) {
    const q = new URL(req.url).searchParams, [client, ws] = Object.values(new WebSocketPair()), res = () => new Response(null, { status: 101, webSocket: client }), refuse = (code, why) => { ws.accept(); ws.close(code, why); return res(); };
    const saved = await this.ctx.storage.get('host'), old = this.host();
    if (q.get('as') === 'host') {
      const key = (q.get('k') || '').slice(0, 40); if (key.length < 16) return refuse(4400, 'bad'); if (saved && saved !== key) return refuse(4409, 'taken');
      if (old) { old.w.serializeAttachment(null); old.w.close(4408, 'replaced'); }
      this.ctx.acceptWebSocket(ws); ws.serializeAttachment({ host: true }); await this.ctx.storage.put('host', key); await this.ctx.storage.deleteAlarm();
      ws.send(frame(0, SYNC, Uint8Array.from(this.live().filter((x) => !x.a.host).map((x) => x.a.cid)))); return res();
    }
    if (!saved) return refuse(4404, 'none'); if (!old) return refuse(4405, 'away');
    const L = this.live().filter((x) => !x.a.host); if (L.length >= SEATS) return refuse(4429, 'full');
    let cid = 1; while (L.some((x) => x.a.cid === cid)) cid++; this.ctx.acceptWebSocket(ws); ws.serializeAttachment({ cid }); old.w.send(frame(cid, OPEN)); return res();
  }
  webSocketMessage(ws, msg) {
    const a = ws.deserializeAttachment(); if (!a) return; const text = typeof msg === 'string', now = Date.now(), r = this.rate.get(ws) || { t: now, n: 0 }; if (now - r.t > 1000) { r.t = now; r.n = 0; } r.n++; this.rate.set(ws, r);
    if (r.n > RATE * (a.host ? 4 : 1) || (text ? msg.length : msg.byteLength) > (a.host ? 20000 : 2000)) { ws.close(4413, 'too much'); this.gone(ws, a, 4413); return; }
    if (!a.host) { this.host()?.w.send(frame(a.cid, text ? TEXT : BIN, text ? enc.encode(msg) : new Uint8Array(msg))); return; }
    if (text || msg.byteLength < 2) return; const b = new Uint8Array(msg), to = b[0], kind = b[1], body = kind === TEXT ? dec.decode(b.subarray(2)) : b.slice(2);
    for (const x of this.live()) { if (x.a.host || (to !== ALL && x.a.cid !== to)) continue; if (kind === CLOSE) { x.w.serializeAttachment(null); x.w.close(4000, 'bye'); } else if (kind === TEXT || kind === BIN) x.w.send(body); }
  }
  async webSocketClose(ws, code) { const a = ws.deserializeAttachment(); try { ws.close(code === 1005 || code === 1006 ? 1000 : code); } catch { /* 이미 닫힘 */ } await this.gone(ws, a, code); }
  async webSocketError(ws) { await this.gone(ws, ws.deserializeAttachment(), 1006); }
  async gone(ws, a, code) {
    if (!a) return; ws.serializeAttachment(null); if (!a.host) { this.host()?.w.send(frame(a.cid, CLOSE)); return; }
    if (code === 1000 || code === 1001) await this.end(); else await this.ctx.storage.setAlarm(Date.now() + GRACE); // 스스로 나간 게 아니면 잠시 기다린다
  }
  async alarm() { if (!this.host()) await this.end(); }
  async end() { for (const x of this.live()) { x.w.serializeAttachment(null); x.w.close(4410, 'host left'); } await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); }
}
