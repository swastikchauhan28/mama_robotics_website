import * as T from 'three';
import { minuteAt, clockAt, followScroll } from './timeline.mjs';
import { materials, pehelwan, tools, drone, rnd } from './model.js';
import { field, U, ROW, L } from './world.js';
import { makeSky, makeFilm, makeLights } from './film.js';
import { makeToolScenes } from './tool-scenes.js';
import { colourResponse, studioLight, blackFloor, contactShadow } from './studio.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], doc = document.documentElement;
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let still = motionPreference.matches;
const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t, seg = (p, a, b) => cl((p - a) / (b - a)), ez = t => t * t * (3 - 2 * t), sm = t => t * t * t * (t * (t * 6 - 15) + 10), out = t => 1 - (1 - t) ** 3;
const rgb = h => [h >> 16 & 255, h >> 8 & 255, h & 255], mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = c => `rgb(${c.map(Math.round).join(',')})`, win = (p, a, b, c, d) => seg(p, a, b) * (1 - seg(p, c, d));
let vw = 1, vh = 1, mob = false, sy = scrollY, secs = {};

/* ---------- daylight for the field scenes ---------- */
const DAY = [ // hour, sky top, sky mid, horizon, glow, sun colour, sun power, elevation, azimuth, ambient, exposure
  [0, 0x03050c, 0x0b1226, 0x27304a, .18, 0x9db4e6, 1.15, 34, 292, .2, 1.1],
  [4.5, 0x040611, 0x14192d, 0x39364e, .24, 0xa8bce2, 1.4, 15, 188, .24, 1.08],
  [5.2, 0x070a18, 0x1b2038, 0xb4633f, .9, 0xff9a5c, 2.2, 6, 196, .3, 1], [6.3, 0x26335c, 0xb0707a, 0xffb868, 1, 0xffb066, 3, 9, 196, .36, 1], [8, 0x33618f, 0x7fa4bd, 0xe6d3b4, .4, 0xffe0b8, 3.3, 30, 232, .6, 1.02],
  [12, 0x2f6a9d, 0x79a9c6, 0xc6d6d6, .1, 0xfff3de, 3.5, 56, 300, .72, 1], [16, 0x3a668f, 0x9db0b4, 0xecd0a0, .4, 0xffdca8, 3.6, 34, 318, .72, 1.05], [18.4, 0x2b2f52, 0xa1616a, 0xf49a5c, 1, 0xff9850, 2.4, 10, 300, .34, .98], [20.2, 0x03050c, 0x0b1226, 0x27304a, .2, 0x9db4e6, 1.15, 34, 292, .2, 1.1]];
const daylight = h => { let i = 0; while (i < DAY.length - 2 && h > DAY[i + 1][0]) i++; const a = DAY[i], b = DAY[i + 1], t = cl((h - a[0]) / (b[0] - a[0])); return a.map((v, k) => [1, 2, 3, 5].includes(k) ? mixc(rgb(v), rgb(b[k]), t) : mix(v, b[k], t)); };

/* ---------- the scenes, in page order ----------
   st: dark studio, light studio or field.  w: opens from a rounded window.  a, b: page colour before and after.
   k: moments [progress, camera, looks at, lens, options].  options: h hour, fog, go speed, ox/oy framing (mx/my on phones), wide: extra width on phones,
   d drone (x, y, z, yaw, pitch), md drone on phones, ex pulled apart, sp spraying, rx/ry Pehelwan position and turn, lit studio lights */
const K0 = [0, 0, 0], W = 0xffffff, G = 0xf5f5f7, HI = [1.5, 90.1, 32.4, .5, 0], DUO = () => mob ? [.62, 2.2, 1.7, -.5, .05] : [.72, 1.95, 1.9, -.5, .05];
// Above the two states, north up, tilted just enough to keep the sense of flight.
const MAP_MID = [-45, 0, -17], MAP_VIEW = [-45, 1150, 520];
const S = [
  { id: 'top', st: 'field', a: 0, b: 0, k: [
    [0, [0, .65, 5.4], [0, .68, 0], 32, { h: 5.67, fog: .021, go: .45, oy: -.15, wide: 1.5, my: -.08, grow: 1.4 }],
    [.55, [0, 1.1, 6.3], [0, .62, 0], 34, { h: 6.1, fog: .019, go: .5, oy: -.08, wide: 1.5, grow: 1.4 }],
    [1, [1.5, 12, 15], [0, .2, 0], 38, { h: 6.7, fog: .008, go: .2, wide: 1.5 }]] },
  { id: 'reach', st: 'night', a: 0, b: 0, k: [
    [0, [1.2, 1.7, 8.6], [0, 1.35, 0], 34, { h: 20.2, oy: -.16, d: [0, 1.5, 0, .35, .04], wide: 1.5, my: -.04 }], [.1, [.6, 1.8, 8.4], [0, 1.35, 0], 34, { h: 20.2, oy: -.16, d: [0, 1.6, 0, .2, .04], wide: 1.5, my: -.04 }], [.8, MAP_VIEW, MAP_MID, 42, { h: 20.2, oy: -.12, d: [0, 8, 2, 0, .04], wide: 1.9, my: -.1 }], [1, MAP_VIEW.map((v, i) => MAP_MID[i] + (v - MAP_MID[i]) * 1.04), MAP_MID, 42, { h: 20.2, oy: -.12, d: [0, 8, 2, 0, .04], wide: 1.9, my: -.1 }]] },
  { id: 'spray', st: 'field', w: 1, a: 0, b: G, k: [
    [0, [-1.5, .66, 4.5], [0, 1.22, -.4], 37, { h: 6.55, fog: .022, go: 1.7, oy: .05, d: [0, 1.98, -.4, .25, .15], sp: 1, grow: 1.7, wide: 1.5, my: .12 }], [1, [1.3, .62, 4.2], [0, 1.22, -.4], 37, { h: 7, fog: .022, go: 1.7, oy: .05, d: [0, 1.98, -.4, -.2, .15], sp: 1, grow: 1.7, wide: 1.5, my: .12 }]] },
  { id: 'land', st: 'field', a: 0, b: 0, k: [
    [0, [1.5, 12, 15], [0, .2, 0], 38, { h: 6.7, fog: .008, wide: 1.5 }],
    [.22, [0, 98, 34], K0, 40, { h: 7.3, fog: .0022, oy: -.035, ox: .2, wide: 2.15, my: .18 }],
    [.61, [0, 98, 34], K0, 40, { h: 8, fog: .0022, oy: -.035, ox: .2, wide: 2.15, my: .18 }],
    [.83, [-3.5, 1.3, 5.8], [0, .65, 0], 32, { h: 8.5, fog: .019, go: .4, ox: .17, wide: 1.6, grow: 1.3 }],
    [1, [-3.5, 1.15, 5.8], [0, .65, 0], 32, { h: 8.7, fog: .019, go: .4, ox: .17, wide: 1.6, grow: 1.3 }]] },
  { id: 'pehel', st: 'field', a: 0, b: 0, k: [
    [0, [-3.5, 1.15, 5.8], [0, .65, 0], 32, { h: 8.7, fog: .019, go: .4, ox: .17, wide: 1.6, grow: 1.3 }],
    [.45, [-3, 1, 5.8], [0, .65, 0], 32, { h: 9.5, fog: .019, go: .4, ox: .18, wide: 1.7, grow: 1.3 }],
    [1, [3.2, 1, 5.8], [0, .65, 0], 32, { h: 11.4, fog: .017, go: .4, ox: .18, wide: 1.7, grow: 1.3 }]] },
  { id: 'sense', st: 'field', a: 0, b: 0, k: [
    [0, [3.2, 1, 5.8], [0, .65, 0], 32, { h: 11.4, fog: .017, go: .4, ox: .18, wide: 1.7, grow: 1.3 }],
    [.19, [.4, .84, 2.4], [0, .735, .9], 26, { h: 12, fog: .017, wide: 1.2 }],
    [.26, [0, .737, 1.2], [0, .735, .9], 26, { h: 12, fog: .017, wide: 1 }],
    // Reverse the eye's viewpoint only inside the small aperture. Interpolating
    // opposing look targets through the camera caused a visible 180-degree flip.
    [.269, [0, .737, 1.2], [0, .735, .9], 26, { h: 12, fog: .017, wide: 1 }],
    [.27, [0, .78, 1.3], [0, .42, 6], 54, { h: 12, fog: .02, wide: 1.05 }],
    [.28, [0, .78, 1.3], [0, .42, 6], 54, { h: 12, fog: .02, wide: 1.05 }],
    [.68, [0, .78, 1.3], [0, .42, 6], 54, { h: 12, fog: .02, go: .25, wide: 1.05 }],
    [.80, [.1, .5, 1.75], [.61, .3, 3.05], 30, { h: 12, fog: .02, ox: .13, wide: 1.2, my: .1 }],
    [.85, [.2, .46, 1.95], [.61, .3, 3.05], 26, { h: 12, fog: .02, ox: .13, wide: 1.2, my: .1 }],
    [.93, [5, 3.8, 1], [1.1, .2, 1.6], 33, { h: 12.3, fog: .017, ox: .10, wide: 1.6, my: .12, grow: 1.25 }],
    [1, [-2.6, 3.8, -9.2], [1.1, .2, 1.6], 33, { h: 12.6, fog: .016, go: .7, ox: .10, wide: 1.6, my: .12, grow: 1.25 }]] },
  { id: 'mind', st: 'field', a: 0, b: 0, k: [
    [0, [-2.6, 3.8, -9.2], [1.1, .2, 1.6], 33, { h: 12.6, fog: .016, go: .7, ox: .10, wide: 1.6, my: .12, grow: 1.25 }],
    [.2, [-2.9, 3.45, -8.8], [1.1, .2, 1.5], 29, { h: 12.9, fog: .016, go: .7, ox: .03, wide: 1.8, my: .12, grow: 1.25 }],
    [.65, [-3.6, 3, -8.2], [1.1, .2, 1.4], 29, { h: 13.4, fog: .016, go: .7, ox: .03, wide: 1.8, my: .12, grow: 1.25 }],
    [1, [-6.8, 1.55, 3.6], [0, .62, -.8], 34, { h: 14.3, fog: .016, wide: 1.8, oy: -.03 }]] },
  { id: 'arms', st: 'field', a: 0, b: 0, k: [
    [0, [-6.8, 1.55, 3.6], [0, .62, -.8], 34, { h: 14.3, fog: .016, wide: 1.8, oy: -.03 }],
    [1, [-6.2, 1.55, 4.6], [0, .62, -.8], 34, { h: 18.3, fog: .016, wide: 1.8, oy: -.03 }]] },
  { id: 'contact', st: 'field', a: 0, b: 0, k: [
    [0, [0, .62, 8.6], [0, 1.2, 0], 33, { h: 18.75, az: 180, fog: .022, go: .5, oy: -.2, d: [1.5, 1.35, 1.9, -.3, .03], md: [.1, 2.15, .6, -.2, .03], grow: 1.6, wide: 1.5, my: -.22 }], [1, [0, .6, 8.1], [0, 1.2, 0], 33, { h: 19.35, az: 180, fog: .022, go: .5, oy: -.2, d: [1.45, 1.42, 1.9, -.25, .03], md: [.1, 2.2, .6, -.2, .03], grow: 1.6, wide: 1.5, my: -.22 }]] },
];
const DEF = { h: 12, az: 0, se: .05, rz: 0, fog: 0, go: 0, ox: 0, oy: 0, mx: 0, my: 0, wide: 1.3, ex: 0, sp: 0, rx: 0, ry: 0, lit: 1, grow: 1 };
for (const s of S) s.k = s.k.map(([p, pos, tgt, fov, o]) => ({ p, pos, tgt, fov, d: null, ...DEF, ...o }));
const sections = [...document.querySelectorAll('main section')];
const order = sections.map(section => section.id);
const scenes = new Map(S.map(scene => [scene.id, scene]));
let endY = 1;
let layoutVersion = 0;
function measure() {
  layoutVersion++;
  vw = doc.clientWidth;
  vh = innerHeight;
  mob = vw <= 820;
  for (const element of sections) {
    const rect = element.getBoundingClientRect();
    secs[element.id] = { y: rect.top + scrollY, h: rect.height };
  }
  endY = Math.max(1, doc.scrollHeight - vh);
  storyWidth = storyCopy.clientWidth;
  storyHeight = storyCopy.clientHeight;
  droneWidth = storyDrone.clientWidth;
}
function where() {
  for (const [index, id] of order.entries()) {
    const s = scenes.get(id);
    if (!s) continue;
    const q = secs[id];
    const pre = scenes.has(order[index - 1]);
    const post = scenes.has(order[index + 1]);
    const bottom = q.y + q.h;
    if (sy < q.y - vh * (pre ? .5 : 1) || sy >= bottom - vh * (post ? .5 : 0)) continue;
    const progress = seg(sy, q.y, bottom - vh);
    const p = id === 'reach' || id === 'spray' ? 1 - progress : progress;
    const continuous = pre && s.st === 'field' && scenes.get(order[index - 1]).st === 'field';
    const continues = post && s.st === 'field' && scenes.get(order[index + 1]).st === 'field';
    const incoming = pre && !continuous ? ez(seg(sy, q.y - vh * .50, q.y)) : 1;
    const outgoing = post && !continues ? ez(seg(sy, bottom - vh, bottom - vh * .50)) : 0;
    const bridge = continuous ? seg(sy, q.y - vh * .5, q.y) : 1;
    return { s, p, previous: continuous ? scenes.get(order[index - 1]) : null, bridge, in: incoming, out: outgoing, open: s.w ? incoming : 1 };
  }
  return null;
}
const clock = $('#clock');
const storyGuide = $('#story-guide'), guideChapter = $('#guide-chapter');
const guideNames = { people: 'Drone support', spray: 'Safer spraying', story: 'Since 2023', reach: 'Farmers reached', top: '10:10 AM · Pehelwan', land: 'The changing field', pehel: 'Meet Pehelwan', sense: 'Pehelwan Sense', mind: 'Pehelwan Mind', arms: 'Pehelwan Arms', compare: 'Built for small farms', farmer: 'The farmer decides', contact: 'Day done. Field done.' };
let lastGuideSection = '', lastGuideY = NaN, lastGuideLayout = -1;
function updateGuide() {
  if (sy === lastGuideY && layoutVersion === lastGuideLayout) return;
  lastGuideY = sy;
  lastGuideLayout = layoutVersion;
  // Split the rail at the hero so either direction from 10:10 AM reads clearly.
  const heroY = Math.max(1, secs.top.y);
  const progress = sy <= heroY ? .5 * sy / heroY : .5 + .5 * (sy - heroY) / Math.max(1, endY - heroY);
  storyGuide.style.setProperty('--guide-progress', `${(cl(progress) * 100).toFixed(2)}%`);
  const middle = sy + vh * .5;
  const section = order.find(id => middle < secs[id].y + secs[id].h) || 'contact';
  if (section !== lastGuideSection) {
    lastGuideSection = section;
    storyGuide.dataset.section = section;
    guideChapter.textContent = guideNames[section] || '';
  }
}
let shownMinute = -1;
function showClock(minute) {
  if (minute === shownMinute) return;
  shownMinute = minute;
  const { label, datetime } = clockAt(minute);
  clock.textContent = label;
  clock.dateTime = datetime;
  clock.parentElement.style.setProperty('--hour', (minute % 720) / 2 + 'deg');
  clock.parentElement.style.setProperty('--minute', (minute % 60) * 6 + 'deg');
}
function shot(s, p) { const k = s.k; let i = 0; while (i < k.length - 2 && p >= k[i + 1].p) i++; const a = k[i], b = k[i + 1], t = sm(seg(p, a.p, b.p)), o = {}; let dt = t; const D = x => { const v = (mob && x.md) || x.d; return typeof v === 'function' ? v() : v; };
  if (Math.max(a.pos[1], b.pos[1]) > 20 && a.pos[1] !== b.pos[1]) dt = (Math.exp(mix(Math.log(a.pos[1]), Math.log(b.pos[1]), t)) - a.pos[1]) / (b.pos[1] - a.pos[1]);
  o.pos = a.pos.map((v, j) => mix(v, b.pos[j], dt)); o.tgt = a.tgt.map((v, j) => mix(v, b.tgt[j], s.st === 'night' ? dt : t)); /* at night the aim climbs with the camera, so the first lights stay in frame */ o.fov = mix(a.fov, b.fov, t); for (const q in DEF) o[q] = mix(a[q], b[q], q === 'fog' ? dt : t); const da = D(a), db = D(b) || da; o.d = da && da.map((v, j) => mix(v, db[j], dt)); return o; }

/* ---------- build ---------- */
const canvas = $('#gl'), sky = $('#sky'), view = $('#view'), bg = $('#bg'); let R, scene, cam, sun, hemi, rimL, rimR, bot, rig, M, TL, F, toolScenes, spot, glows = [], dust, pile, path, lines = [], leaf, quality = 1, DR, spray, cone, link, lampGlow, SKY, FILM, LT, mist, ledGlow = [], envs = {}, floor, shadows = {}, stage = '', noz = [0, 1, 2, 3].map(() => new T.Vector3());
let renderReady = false;
async function build() {
  R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); R.setClearColor(0, 0); R.shadowMap.enabled = false; R.shadowMap.type = T.PCFSoftShadowMap; colourResponse(); R.toneMapping = T.CustomToneMapping;
  const low = innerWidth <= 820; scene = new T.Scene(); scene.fog = new T.FogExp2(0, .014); cam = new T.PerspectiveCamera(30, 1, .04, 3200); envs = { dark: studioLight(R, 'dark'), light: studioLight(R, 'light') };
  sun = new T.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.setScalar(1024); Object.assign(sun.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5, near: 1, far: 60 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .012; scene.add(sun, sun.target); hemi = new T.HemisphereLight(0xffffff, 0x3a2a1c, .6); scene.add(hemi);
  rimL = new T.DirectionalLight(0xdfe8ff, 0); rimL.position.set(-6, 3.4, -5); rimR = new T.DirectionalLight(0xfff1e2, 0); rimR.position.set(6, 3.8, -5); scene.add(rimL, rimR);
  M = materials(); bot = pehelwan(M); TL = tools(M); rig = new T.Group(); rig.add(bot.g); scene.add(rig); for (const k in TL) { TL[k].g.visible = false; TL[k].a = 0; rig.add(TL[k].g); } TL.bed.fruit.forEach(o => { o.home = o.position.clone(); bot.bed.add(o); o.visible = false; }); bot.deck.visible = false;
  F = field(low); scene.add(F.g); floor = blackFloor(low); scene.add(floor);
  toolScenes = makeToolScenes(); scene.add(toolScenes.house, toolScenes.yard); toolScenes.update(0, 0);
  // Thousands of moving leaves are costly shadow casters. Keep the robot's
  // ground shadow, while foliage receives it without rerendering the field.
  F.g.children.forEach(o => { if (o.customDepthMaterial) o.castShadow = false; });
  shadows.bot = contactShadow(2.3, 3.5, 13, .62, (g, n) => { g.globalAlpha = .55; g.fillRect(n * .28, n * .16, n * .44, n * .68); g.globalAlpha = 1; for (const x of [.28, .625]) for (const y of [.2, .615]) g.fillRect(n * x, n * y, n * .095, n * .15); });
  shadows.tool = contactShadow(2.6, 2.6, 18, .5, (g, n) => { g.globalAlpha = .6; g.fillRect(n * .26, n * .2, n * .48, n * .56); }); shadows.tool.position.set(0, .003, -2.5); shadows.drone = contactShadow(4, 4, 46, .085, (g, n) => { g.beginPath(); g.ellipse(n / 2, n / 2, n * .2, n * .2, 0, 0, 7); g.fill(); }); for (const k in shadows) { shadows[k].position.y = .003; scene.add(shadows[k]); }
  const gt = document.createElement('canvas'); gt.width = gt.height = 128; { const g = gt.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.12, 'rgba(255,255,255,.55)'); q.addColorStop(.35, 'rgba(255,255,255,.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } const gtx = new T.CanvasTexture(gt);
  const glow = (c, s, p, par) => { const o = new T.Sprite(new T.SpriteMaterial({ map: gtx, color: c, blending: T.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false, transparent: true })); o.scale.setScalar(s); o.position.copy(p); par.add(o); return o; };
  for (const b of bot.beacons) glows.push(glow(0xff9a2a, .9, new T.Vector3(0, .05, 0), b));
  lampGlow = glow(0xffe6bd, 1.5, new T.Vector3(0, .53, 1.14), bot.g);
  DR = drone(M); DR.g.rotation.order = 'YXZ'; scene.add(DR.g); for (const l of DR.leds) ledGlow.push(glow(l.front ? 0xff3a22 : 0x3dff6a, .3, new T.Vector3(0, .004, 0), l.m));
  { // spray: fine mist and bright drops leaving four nozzles, pushed down by the rotors and left behind by the flight
    const n = low ? 2400 : 7500, s = [], e = []; for (let i = 0; i < n; i++) { s.push(rnd(i, 1), rnd(i, 2), rnd(i, 3)); e.push(i % 4, rnd(i, 4) < .4 ? 1 : 0); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(s, 3)); g.setAttribute('e', new T.Float32BufferAttribute(e, 2));
    spray = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: U.uT, n: { value: noz }, on: { value: 0 }, v: { value: 0 }, px: { value: 1 }, c: { value: new T.Color() } }, vertexShader: `attribute vec2 e;uniform float t,on,v,px;uniform vec3 n[4];varying float a;varying float m;void main(){vec3 o=e.x<.5?n[0]:e.x<1.5?n[1]:e.x<2.5?n[2]:n[3];m=e.y;float L=mix(.75,1.7,m),u=fract(t/L+position.x),ag=u*L;float an=position.y*6.2832,r=sqrt(position.z)*mix(.5,.62,m)*pow(u,.62)+.012;vec3 p=o+vec3(cos(an)*r,0.,sin(an)*r);float fall=max(.1,o.y-.45);p.y-=fall*(1.-pow(1.-u,mix(1.5,2.2,m)))*mix(1.,.9,m);p.y+=m*smoothstep(.55,1.,u)*.16*position.x;p.z-=v*ag*mix(.35,.75,m)*u;p.x+=sin(t*.9+position.x*30.)*.06*m*u;vec4 q=modelViewMatrix*vec4(p,1.);a=on*smoothstep(0.,.05,u)*pow(1.-u,mix(.7,1.1,m));gl_Position=projectionMatrix*q;gl_PointSize=px*mix(1.1+position.x*1.5,12.+u*86.,m)/-q.z;}`, fragmentShader: `uniform vec3 c;varying float a,m;void main(){float d=length(gl_PointCoord-.5);float k=m>.5?smoothstep(.5,0.,d)*.12:smoothstep(.5,.1,d)*.6;gl_FragColor=vec4(c,a*k);}` })); spray.frustumCulled = false; scene.add(spray); }
  { // the drone looks down, and tells the ground what it sees
    const add = { transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, premultipliedAlpha: true }, vs = 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', g = new T.CylinderGeometry(.03, 1, 1, 64, 1, true); g.translate(0, -.5, 0); cone = new T.Mesh(g, new T.ShaderMaterial({ ...add, uniforms: { t: U.uT, a: { value: 0 } }, vertexShader: vs, fragmentShader: 'uniform float t,a;varying vec2 v;void main(){float b=exp(-abs(fract(v.y+t*.3)-.5)*16.);gl_FragColor=vec4(vec3(1.,.96,.86)*a*(.03+.16*v.y*v.y*v.y+b*.07+smoothstep(.025,.0,v.y)*.34),0.);}' })); scene.add(cone);
    link = new T.Mesh(new T.BufferGeometry(), new T.ShaderMaterial({ ...add, depthTest: false, uniforms: { t: U.uT, a: { value: 0 } }, vertexShader: vs, fragmentShader: 'uniform float t,a;varying vec2 v;void main(){float h=exp(-abs(fract(t*.42)-v.x)*9.);gl_FragColor=vec4(vec3(1.,.97,.9)*a*(.22+h),0.);}' })); const e = innerWidth <= 820 ? [.62, 2.2, 1.7] : [.72, 1.95, 1.9]; link.geometry = new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(e[0], e[1] - .5, e[2]), new T.Vector3(.1, 1.8, 1.35), new T.Vector3(0, .82, .95)), 60, .0055, 8); link.renderOrder = 6; scene.add(link); }
  spot = new T.SpotLight(0xffe9c4, 0, 22, .42, .75, 1.3); spot.position.set(0, .62, 1.15); spot.target.position.set(0, -.1, 9); scene.add(spot, spot.target);
  { const n = low ? 120 : 260, p = [], s = []; for (let i = 0; i < n; i++) { p.push((rnd(i, 1) - .5) * 13, rnd(i, 2) ** 1.6 * 3, (rnd(i, 3) - .5) * 15); s.push(rnd(i, 4), rnd(i, 5)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('s', new T.Float32BufferAttribute(s, 2)); dust = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, blending: T.AdditiveBlending, uniforms: { t: U.uT, c: { value: new T.Color() }, a: { value: 1 }, px: { value: 1 } }, vertexShader: `attribute vec2 s;uniform float t,px;varying float v;void main(){vec3 p=position;p.x+=sin(t*.21+s.x*40.)*.5;p.y+=sin(t*.17+s.y*30.)*.18;p.z=mod(p.z-t*(.12+s.x*.22)+7.5,15.)-7.5;vec4 m=modelViewMatrix*vec4(p,1.);v=(.25+.75*s.y)*smoothstep(.3,1.6,-m.z)*smoothstep(13.,5.,-m.z);gl_Position=projectionMatrix*m;gl_PointSize=px*(3.+s.x*7.)/-m.z;}`, fragmentShader: `uniform vec3 c;uniform float a;varying float v;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*v*a*smoothstep(.5,.05,d),0.);}` })); dust.frustumCulled = false; scene.add(dust); }
  for (const h of [L / 2, L / 2 * .5618]) { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, fog: false, opacity: 0, toneMapped: false, depthTest: false }); for (const [x, z, a, b] of [[0, h, 2 * h, .22], [0, -h, 2 * h, .22], [h, 0, .22, 2 * h], [-h, 0, .22, 2 * h]]) { const o = new T.Mesh(new T.PlaneGeometry(a, b), m); o.rotation.x = -Math.PI / 2; o.position.set(x, .7, z); o.renderOrder = 5; g.add(o); } g.m = m; scene.add(g); lines.push(g); }
  { // the plan, drawn on the ground
    const c = []; for (let z = 1.3; z < 17; z += .25) c.push([0, z]); for (let a = 0; a <= 1.001; a += .05) c.push([ROW - Math.cos(a * Math.PI) * ROW, 17 + Math.sin(a * Math.PI) * 1.5]); for (let z = 17; z > -12; z -= .25) c.push([2 * ROW, z]); const p = [], u = [], ix = []; let d = 0; c.forEach(([x, z], i) => { const q = c[Math.min(i + 1, c.length - 1)], o = c[Math.max(i - 1, 0)], dx = q[0] - o[0], dz = q[1] - o[1], l = Math.hypot(dx, dz) || 1; if (i) d += Math.hypot(x - o[0], z - o[1]); for (const s of [-1, 1]) { p.push(x + dz / l * s * .2, .2, z - dx / l * s * .2); u.push(s, d); } if (i) { const b = i * 2; ix.push(b - 2, b - 1, b, b - 1, b + 1, b); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix);
    path = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { t: U.uT, p: { value: 0 }, d: { value: d } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float t,p,d;varying vec2 v;void main(){float reveal=smoothstep(p*d,p*d-.6,v.y),edge=smoothstep(.77,.92,abs(v.x)),stripe=1.-smoothstep(.035,.11,abs(fract(v.y*.42+abs(v.x)*.36)-.5)),head=smoothstep(p*d-1.6,p*d,v.y),glow=exp(-abs(v.y-mod(t*5.,d+8.))*.7);float a=reveal*clamp(.12+edge*.76+stripe*.52+head*.3+glow*.15,0.,.98);gl_FragColor=vec4(vec3(1.),a);}' })); path.frustumCulled = false; scene.add(path); }
  { pile = new T.Group(); pile.k = 0; const g = new T.SphereGeometry(.062, 18, 14); for (let i = 0; i < 150; i++) { const a = rnd(i, 31) * 6.28, q = Math.sqrt(rnd(i, 32)), o = new T.Mesh(g, i % 5 ? M.produce : M.crate); o.position.set(Math.cos(a) * q * .62, 0, -1.62 + Math.sin(a) * q * .5); o.y = .04 + (1 - q) * .4 * rnd(i, 33) ** .4; o.s = .85 + rnd(i, 34) * .5; o.castShadow = o.receiveShadow = true; pile.add(o); } scene.add(pile); }
  { leaf = new T.Group(); leaf.position.set(.61, .04, 3.05); for (let i = 0; i < 11; i++) { const bad = i === 4, P = [], C = [], I = [], a = bad ? 3.9 : i * 2.399 + .4, l = bad ? .52 : .4 + rnd(i, 4) * .2, sp = bad ? .72 : .25 + rnd(i, 8) * .6; for (let k = 0; k <= 14; k++) { const u = k / 14, r = sp * l * (u * .35 + u * u * .95), y = l * (u * 1.18 - u * u * (.28 + sp * .5)), w = .017 * Math.sin(Math.PI * Math.min(.97, .16 + u * .84)), bx = Math.cos(a + 1.57), bz = Math.sin(a + 1.57); for (const s of [-1, 0, 1]) { P.push(Math.cos(a) * r + bx * w * s, y - (s ? 0 : w * .4), Math.sin(a) * r + bz * w * s); const f = bad ? .35 + .65 * rnd(k, s + 5) : 0, g = mix(.35, 1, u * u); C.push(mix(.35 * g, 1, f), mix(.75 * g, .6, f), mix(.36 * g, .1, f)); } if (k < 14) { const b = k * 3; I.push(b, b + 1, b + 3, b + 1, b + 4, b + 3, b + 1, b + 2, b + 4, b + 2, b + 5, b + 4); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); const o = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, fog: false, toneMapped: false })); leaf.add(o); } leaf.glow = glow(0xffa53a, .5, new T.Vector3(-.16, .38, -.15), leaf); scene.add(leaf); }
  SKY = makeSky(); scene.add(SKY); FILM = makeFilm(R, low); FILM.lite = true; LT = makeLights(); LT.visible = false; scene.add(LT);
  { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); for (let i = 0; i < 60; i++) { const x = 40 + rnd(i, 1) * 176, y = 26 + rnd(i, 2) * 14, r = 10 + rnd(i, 3) * 24, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.11)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 256, 64); } const tx = new T.CanvasTexture(c); mist = new T.Group(); for (let i = 0; i < 18; i++) { const o = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, fog: false, toneMapped: false, opacity: .5 })), z = -13 - i * 4.6, w = 26 + rnd(i, 5) * 34; o.scale.set(w, 1.6 + rnd(i, 6) * 2.2, 1); o.position.set((rnd(i, 7) - .5) * 80, .9 + rnd(i, 8) * .9, z); o.x0 = o.position.x; o.renderOrder = 2; mist.add(o); } scene.add(mist); }
  if (low) quality = .88; size();
  // Prepare hidden tool/field materials before the reader reaches them. Keep
  // the usable poster visible while the GPU compiles, rather than stalling a scroll.
  scene.environment = envs.light;
  await R.compileAsync(scene, cam);
    renderReady = true;
}
function size() { const pr = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1200000 / (vw * vh))) * quality; R.setPixelRatio(pr); R.setSize(vw, vh, false); cam.aspect = vw / vh; const B = R.getDrawingBufferSize(new T.Vector2()); if (!FILM.lite) FILM.size(B.x, B.y); LT.u.px.value = pr; dust.material.uniforms.px.value = pr * vh / 700 * 3; spray.material.uniforms.px.value = pr * vh / 700 * 4.4; }

/* ---------- tools ---------- */
const names = ['weeder', 'bed', 'arms', 'load', 'clean'], armBtns = $$('#toolset button'), armTxt = $$('#toolnote p'), knob = $('#knob'); let toolI = -1, tip = 0, deckA = 0, camT = [0, 0, 1], wasArms = false;
function setTool(i) { const b = armBtns[i], bx = $('#toolset'); armBtns.forEach((q, n) => q.setAttribute('aria-pressed', n === i)); armTxt.forEach((q, n) => q.classList.toggle('on', n === i)); knob.style.width = b.offsetWidth + 'px'; knob.style.transform = `translateX(${b.offsetLeft}px)`; if (bx.scrollWidth > bx.clientWidth) bx.scrollTo({ left: b.offsetLeft - (bx.clientWidth - b.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' }); }
const toolFrom = p => Math.min(4, Math.floor(seg(p, .02, .98) * 5)); armBtns.forEach((b, i) => b.addEventListener('click', () => { const s = secs.arms; go(s.y + (.02 + (i + .5) / 5 * .96) * (s.h - vh)); }));

/* ---------- words ---------- */
const v3 = new T.Vector3(), pin = (el, x, y, z, o) => {
  if (!o) {
    if (el.style.opacity !== '0') el.style.opacity = '0';
    return;
  }
  v3.set(x, y, z).project(cam);
  el.style.opacity = v3.z > 1 ? 0 : o;
  el.style.transform = `translate(${((v3.x * .5 + .5) * vw).toFixed(1)}px,${((-v3.y * .5 + .5) * vh).toFixed(1)}px)`;
};
const pinCue = (el, x, y, z, opacity) => {
  if (!opacity) { el.style.opacity = '0'; return; }
  v3.set(x, y, z).project(cam);
  const px = (v3.x * .5 + .5) * vw, py = (-v3.y * .5 + .5) * vh;
  // Fade before a leader line reaches the copy or the edge of the viewport.
  const inside = seg(px, vw * .15, vw * .23) * (1 - seg(px, vw * .73, vw * .83)) * seg(py, vh * .13, vh * .20) * (1 - seg(py, vh * .73, vh * .84));
  el.style.opacity = (v3.z > 1 ? 0 : opacity * inside).toFixed(3);
  el.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px)`;
};
const caps = $$('[data-s]').map(e => ({ e, s: e.dataset.s, w: e.dataset.w.split(' ').map(Number), o: -1 })), words = [];
$$('.fill').forEach(e => { const h = e.innerHTML.split(/(<[^>]+>[^<]*<\/[^>]+>|\s+)/).filter(x => x && x.trim()); e.innerHTML = h.map(x => `<span>${x}</span>`).join(' '); words.push(...e.children); });
const storyCopy = $('.story-copy');
const storyDrone = $('.story-craft');
const stillDrone = storyDrone.getAttribute('src');
let storyWidth = 0, storyHeight = 0, droneWidth = 0;
let flightTime = 0, flying = false;
let lastStoryProgress = null;

function updateStory(dt) {
  const { y, h } = secs.story;
  const visible = sy > y - vh && sy < y + h && !document.hidden;
  const shouldFly = visible && !still;
  if (shouldFly !== flying) {
    flying = shouldFly;
    storyDrone.src = flying ? storyDrone.dataset.flying : stillDrone;
    storyDrone.style.removeProperty('transform');
    storyDrone.style.removeProperty('opacity');
  }
  if (!visible) return;

  // The past is read upwards. Word lighting follows the reader even when the
  // drone is circling on its own clock.
  const progress = still ? 1 : 1 - seg(sy, y, y + h - vh);
  if (progress !== lastStoryProgress) {
    lastStoryProgress = progress;
    words.forEach((word, i) => {
      word.style.opacity = mix(.38, 1, seg(progress * (words.length + 6), i, i + 6)).toFixed(3);
    });
  }
  if (!flying) return;

  flightTime += dt;
  const angle = flightTime * Math.PI / 16 + progress * Math.PI * 1.4 - 1;
  const cruiseX = .5 + .43 * Math.sin(angle);
  const cruiseY = storyHeight * (.08 + .74 * progress + .13 * Math.cos(angle)) - droneWidth * .42;
  // Enter from the reach count, descend across the sentences, then climb
  // toward the field as the sticky paragraph scrolls away below it.
  const arrival = ez(seg(y + h - vh - sy, -vh * .65, 0));
  const closing = ez(seg(progress, .8, 1));
  const handoff = ez(seg(y - sy, 0, vh * .31));
  const approachX = mix(cruiseX, .5, closing * .55);
  const x = mix(-droneWidth, (storyWidth - droneWidth) * mix(approachX, .5, handoff), arrival);
  const climbY = -droneWidth * .65 + 8 * Math.cos(angle);
  const altitude = mix(mix(cruiseY, climbY, closing), -vh * .55, handoff);
  const bank = 4 * Math.cos(angle) - handoff * 5;
  const scale = mix(.78, 1, arrival) * (1 - .42 * handoff);
  storyDrone.style.transform = `translate3d(${x.toFixed(2)}px,${altitude.toFixed(2)}px,0) rotate(${bank.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
  storyDrone.style.opacity = (arrival * (1 - handoff)).toFixed(3);
}
const E = {}; for (const i of ['bar', 'count', 'lights', 'fw', 'scrim', 'black', 'nameB', 'te1', 'te2', 'tleaf', 't61', 't23', 'cue-drone', 'cue-pehel', 'cue-tool', 'ha', 'yr']) E[i] = $('#' + i);
let last = 0, mx = 0, my = 0, pmx = 0, pmy = 0, sampleSeconds = 0, sampleFrames = 0; addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / vw - .5; my = e.clientY / vh - .5; } }, { passive: true });

let lastY = -1, lastLayout = -1, lastRenderer, lastReady;
function frame(now) {
  requestAnimationFrame(frame);
  const rd = Math.min(.4, (now - last) / 1000 || .016), dt = Math.min(.05, rd);
  last = now;
  const actualY = scrollY;
  const direct = still || playing || chapterTarget !== null || lastLayout !== layoutVersion;
  sy = direct ? actualY : followScroll(sy, actualY, rd, vh);
  if (chapterTarget !== null && Math.abs(actualY - chapterTarget) <= 1) chapterTarget = null;
  updateStory(dt);
  updateGuide();
  if ((still || !R) && sy === lastY && layoutVersion === lastLayout && R === lastRenderer && renderReady === lastReady) return;
  lastY = sy;
  lastLayout = layoutVersion;
  lastRenderer = R;
  lastReady = renderReady;
  const minute = minuteAt(sy, secs.top.y, endY);
  showClock(minute);
  const d = 1 - Math.exp(-rd * 5), slowd = 1 - Math.exp(-rd * 2.8), A = where();
  // menu colour follows what is under it
  { const mid = sy + 24; let lt = false; for (const id of order) { const q = secs[id]; if (mid >= q.y && mid < q.y + q.h) lt = ['people', 'farmer'].includes(id); } if (A && mid < secs[A.s.id].y + secs[A.s.id].h && mid >= secs[A.s.id].y - vh / 2) lt = A.s.st === 'light' || (A.s.st === 'field' && (A.open < .7 && A.s.a > 0 || A.out > .3 && A.s.b > 0)); E.bar.classList.toggle('lt', lt); E.bar.classList.toggle('clear', A?.s.id === 'top'); }
  // captions
  for (const c of caps) { let o = 0, y = 0; if (A && A.s.id === c.s) { const u = seg(A.p, c.w[0], c.w[1]), v = seg(A.p, c.w[2], c.w[3]); o = (c.w[1] <= 0 ? 1 : ez(u)) * (c.w[2] >= 1 ? 1 : 1 - ez(v)) * A.in * (1 - A.out) * (A.s.w ? seg(A.open, .55, 1) : 1); y = ((c.w[1] <= 0 ? 0 : 1 - out(u)) * 26 - (c.w[2] >= 1 ? 0 : v) * 26) * (still ? 0 : 1);  } if (o !== c.o) { c.o = o; c.e.style.opacity = o.toFixed(3); c.e.style.visibility = o < .01 ? 'hidden' : 'visible'; } if (o > .01) c.e.style.transform = y ? `translate3d(0,${y.toFixed(1)}px,0)` : ''; }
  if (!A) { view.style.visibility = 'hidden'; $('#iris').style.display = 'none'; for (const cue of [E['cue-drone'], E['cue-pehel'], E['cue-tool']]) cue.style.opacity = '0'; return; }
  view.style.visibility = 'visible';
  const { s, p } = A, id = s.id, Q = shot(s, p), fld = s.st === 'field', nite = s.st === 'night', drk = s.st === 'dark', lgt = s.st === 'light', vis = A.in * (1 - A.out);
  if (A.previous && A.bridge < 1) {
    const previous = shot(A.previous, 1);
    const blend = ez(A.bridge);
    for (const property of ['pos', 'tgt']) Q[property] = previous[property].map((v, i) => mix(v, Q[property][i], blend));
    for (const property of ['fov', ...Object.keys(DEF)]) Q[property] = mix(previous[property], Q[property], blend);
  }
  if (nite && vh < 480) Q.fov *= mix(1, 1.24, seg(p, .1, .8)); // short landscape phones: keep the map clear of both captions
  // page colour and window
  bg.style.background = css(mixc(rgb(s.a), rgb(s.b), fld ? seg(p, .4, .6) : 0)); if (s.w) { const q = 1 - A.open, r = A.out, i = Math.max(q, r * .55), x = i * (mob ? 5 : 9), y = i * 13; view.style.clipPath = i > .001 ? `inset(${y}vh ${x}vw ${y}vh ${x}vw round ${Math.min(36, i * 220).toFixed(1)}px)` : 'none'; } else view.style.clipPath = 'none'; view.style.opacity = vis.toFixed(3);
  if (id === 'land') { const q = ez(seg(p, .26, .48)); U.uKeep.value = p > .68 ? 1 : mix(1, .5618, q); E.yr.textContent = Math.round(mix(1961, 2023, q)); E.ha.textContent = (.339 * mix(1, .5618, q) ** 2).toFixed(2); } else U.uKeep.value = 1;
  if (view.dataset.scene !== id) {
    view.dataset.scene = id;
    const poster = { reach: 'card-call.webp', spray: 'card-call.webp', duo: 'hero.webp', contact: 'hero.webp' }[id] || 'farmer.jpg';
    view.style.setProperty('--poster', 'url(assets/' + poster + ')');
  }
  // Text and tool selection stay usable on devices without a GPU.
  let farmers = 1;
  if (nite) {
    const u = seg(p, .1, .8);
    farmers = Math.round(Math.exp(Math.log(125000) * (ez(u) * .55 + u * .45)));
    const count = farmers.toLocaleString('en-IN');
    if (E.count.textContent !== count) {
      E.count.textContent = count;
      E.fw.textContent = farmers === 1 ? 'farmer reached.' : 'farmers reached.';
    }
  }
  if (id === 'arms') {
    const i = toolFrom(p);
    if (i !== toolI) { toolI = i; setTool(i); }
  }
  if (!R || !renderReady) { $('#iris').style.display = 'none'; for (const cue of [E['cue-drone'], E['cue-pehel'], E['cue-tool']]) cue.style.opacity = '0'; return; }
  if (id === 'spray') Q.h = minute / 60;
  // change of set
  if (stage !== s.st) { stage = s.st; F.g.visible = fld; F.trees.visible = fld; SKY.visible = fld || nite; LT.visible = nite; sky.style.background = 'none'; canvas.style.opacity = 1; floor.visible = drk; scene.environment = fld ? envs.light : nite ? envs.dark : envs[s.st]; M.envK = -1; }
  U.uT.value += still ? 0 : dt; const run = still ? 0 : Q.go; U.uTravel.value = (U.uTravel.value + run * dt) % (L * 8); U.uGrow.value = Q.grow; const spin = run * dt / .3; for (const w of bot.wheels) w.rotation.x += spin; for (const k in TL) for (const w of TL[k].spin) w.rotation.x += spin;
  const boota = 1, bounce = run > 0 ? Math.sin(now * .011) * .004 + Math.sin(now * .0173) * .003 : 0;
  // The robot is naturally behind the eye camera. Leave it in the scene so
  // it enters the frame continuously during the pullback instead of popping in.
  rig.visible = !(id === 'reach' || id === 'spray'); rig.position.set(Q.rx, bounce, (mob ? 0 : Q.rz) - (1 - boota) * 11); rig.rotation.set(0, Q.ry, run > 0 ? Math.sin(now * .0052) * .0035 : 0);
  // tools
  const inArms = id === 'arms'; let want = id === 'mind' || id === 'duo' || id === 'sense' && p >= .85 ? 'weeder' : null; if (inArms) { const i = toolFrom(p); want = names[i]; } if (inArms !== wasArms) { wasArms = inArms; for (const n of names) TL[n].a = n === want ? 1 : 0; deckA = want === 'arms' || want === 'load' ? 1 : 0; tip = 0; }
  const houseAmount = inArms ? ez(seg(p, .37, .46)) * (1 - ez(seg(p, .58, .66))) : 0;
  const pavingAmount = inArms ? ez(seg(p, .58, .69)) : 0;
  toolScenes.update(houseAmount, pavingAmount);
  U.uFloor.value = pavingAmount;
  // Mounted tools collapse toward the deck so reverse scrolling never sends crates above the view.
  for (const n of names) { const t = TL[n], on = want === n; t.a += ((on ? 1 : 0) - t.a) * (on ? slowd : d * 1.8); if (t.a < .012 && !on) t.a = 0; if (on && !inArms) t.a = 1; if (n !== 'bed') { t.g.visible = t.a > 0; const z = 1 - ez(cl(t.a)), mounted = n === 'arms' || n === 'load'; t.g.position.set(0, mounted ? z * .2 : 0, mounted ? 0 : -z * 6); t.g.scale.setScalar(mounted ? .001 + .999 * ez(cl(t.a)) : 1); } }
  const noBed = inArms && (want === 'arms' || want === 'load'); deckA += ((noBed ? 1 : 0) - deckA) * d; bot.bed.visible = deckA < .97; bot.bed.position.y = .7 + ez(cl(deckA)) * 1.7; bot.bed.scale.setScalar(1 - .999 * ez(seg(deckA, .4, 1))); bot.deck.visible = deckA > .03; tip += ((want === 'bed' && TL.bed.a > .75 ? 1 : 0) - tip) * slowd * .6; bot.bed.rotation.x = -tip * .56 * (1 - deckA);
  { const t = TL.bed; for (let i = 0; i < t.fruit.length; i++) { const o = t.fruit[i], h = o.home, sl = ez(seg(tip, .2 + rnd(i, 9) * .35, .6 + rnd(i, 9) * .4)); o.visible = want === 'bed' && t.a > .05 && sl < .98; o.position.set(h.x, mix(h.y, .04, Math.min(1, sl * 1.6)), mix(h.z, -.22, sl)); } pile.visible = inArms && (want === 'bed' && tip > .3 || pile.k > .02); pile.k += ((want === 'bed' ? seg(tip, .4, .95) : 0) - pile.k) * d; if (pile.visible) pile.children.forEach((o, i) => { const u = ez(cl(pile.k * 1.5 - i / 150 * .5)); o.scale.setScalar(Math.max(.001, u * o.s)); o.position.y = o.y + (1 - u) * .35; }); }
  if (TL.clean.brush) TL.clean.brush.rotation.x -= dt * 7; for (const a of TL.arms.arms) { const c = U.uT.value * .75 + (a.side > 0 ? 0 : 2.1), g = Math.sin(c), h = Math.sin(c * .63 + 1); a.j0.rotation.y = (a.side > 0 ? 1.1 : -1.1) + h * .5; a.j1.rotation.x = .34 + g * .2; a.j2.rotation.x = 1.15 - g * .26; a.j3.rotation.x = .3 + g * .25; }
  // the drone
  DR.g.visible = !!Q.d; if (Q.d) { const g = DR.g, t = U.uT.value, w = Q.pos[1] > 20 ? .4 : 1, a = 1 - boota; g.position.set(Q.d[0] + Math.sin(t * .7) * .02 * w, Q.d[1] + Math.sin(t * 1.1) * .025 * w + a * 2.4, Q.d[2] - a * 1.5); g.rotation.set(Q.d[4] + Math.sin(t * .9) * .012 + a * .12, Q.d[3] + a * .25, Math.sin(t * .8 + 1) * .018); if (!still && fld && Q.pos[1] < 20 && !Q.ex) { const f = id === 'top' || id === 'contact' ? 1 : .5; g.position.x += pmx * .6 * f; g.position.y -= pmy * .16 * f; g.rotation.z -= (mx - pmx) * .5 * f; g.rotation.x += (my - pmy) * .3 * f; } DR.setEx(Q.ex); for (const r of DR.props) r.o.rotation.y += still ? 0 : r.d * dt * mix(31, .5, seg(Q.ex, 0, .25)); M.blur.uniforms.a.value = mix(drk ? .2 : .3, 0, seg(Q.ex, 0, .3)); M.blur.uniforms.c.value.setHex(drk ? 0x9aa0a8 : 0x20242a); g.updateMatrixWorld(); noz.forEach((n, i) => n.copy(DR.nozzles[i]).applyMatrix4(g.matrixWorld)); }
  spray.visible = Q.sp > .01; spray.material.uniforms.on.value = Q.sp; spray.material.uniforms.v.value = run; U.uWash.value.set(Q.d ? Q.d[0] : 0, Q.d ? Q.d[2] : 0, Q.d && fld && Q.d[1] < 4 ? (1 - seg(Q.d[1], 1.7, 3.4)) * 1.5 : 0);
  { const a = id === 'duo' ? seg(p, .1, .34) : 0; cone.visible = link.visible = a > .01; if (a) { cone.position.copy(DR.g.position).y -= .5; cone.scale.set(.95, DR.g.position.y - .55, .95); cone.material.uniforms.a.value = a; link.material.uniforms.a.value = seg(p, .34, .5); } }
  shadows.bot.visible = (lgt || fld) && rig.visible; shadows.drone.visible = (lgt || fld) && !!Q.d; shadows.tool.visible = inArms; { const b = want === 'bed'; shadows.tool.material.opacity = shadows.tool.a * (b ? pile.k * .7 : Math.max(TL.weeder.a, TL.clean.a)); shadows.tool.position.z = b ? -1.66 : -2.5; shadows.tool.scale.setScalar(b ? .72 : 1); } shadows.drone.scale.setScalar(1 + Q.ex * .25);
  // camera
  const T5 = { weeder: [-.42, 0, 1.12], bed: [.2, .22, 1.34], arms: [.72, .08, .56], load: [.72, .26, .82], clean: [-.14, -.03, 1.08] }[want], mobileScale = { weeder: 1.3, arms: 1.4, clean: 1.3 }[want] || 1, ct = inArms && T5 ? (mob ? [T5[0], T5[1], T5[2] * mobileScale] : T5) : [0, 0, 1]; camT = inArms ? camT.map((v, i) => v + (ct[i] - v) * slowd) : [0, 0, 1];
  const pointerEase = 1 - Math.exp(-dt / .16);
  pmx += (mx - pmx) * pointerEase; pmy += (my - pmy) * pointerEase; const sc = Math.hypot(...Q.pos.map((v, i) => v - Q.tgt[i])), tz = Q.tgt[2] + camT[0], tyy = Q.tgt[1] + camT[1]; cam.position.set(Q.tgt[0] + (Q.pos[0] - Q.tgt[0]) * camT[2], tyy + (Q.pos[1] - Q.tgt[1]) * camT[2], tz + (Q.pos[2] - Q.tgt[2]) * camT[2]); if (!still && sc < 40) { cam.position.x += pmx * sc * .04; cam.position.y -= pmy * sc * .02; }
  cam.lookAt(Q.tgt[0], tyy, tz); const asp = vw / vh; cam.fov = mob ? 2 * Math.atan(Math.tan(Q.fov * Math.PI / 360) * Q.wide) * 180 / Math.PI : Q.fov * (asp < 1.6 ? mix(1.4, 1, seg(asp, 1, 1.6)) : 1); const ox = mob ? Q.mx : Q.ox, oy = mob ? Q.my : Q.oy; cam.setViewOffset(vw, vh, -ox * vw, oy * vh, vw, vh); cam.updateMatrixWorld();
  // light
  const scanProgress = seg(p, .28, .85), see = id === 'sense' ? ez(seg(p, .28, .39)) * (1 - ez(seg(p, .85, 1))) : 0, D = daylight(Q.h), set = (env, f = 1) => { const q = env + f * 10; if (M.envK === q) return; M.envK = q; for (const n in M) if (M[n].isMaterial) M[n].envMapIntensity = env * (n === 'steel' || n === 'bar' || n === 'rim' ? 1.15 : 1); F.g.traverse(o => { if (o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = env * .25; }); };
  if (fld) {
    const fogc = mixc(D[3], D[2], .18); scene.fog.color.setRGB(...fogc.map(v => v / 255), T.SRGBColorSpace); scene.fog.density = Q.fog; sun.color.setRGB(...D[5].map(v => v / 255), T.SRGBColorSpace); sun.intensity = D[6] * 1.08; const el = D[7] * Math.PI / 180, az = (Q.az || D[8]) * Math.PI / 180, fz = id === 'mind' ? -1.1 : -.2; sun.target.position.set(0, 0, fz); const la0 = az + (Q.az ? .62 : 0); sun.position.set(Math.sin(la0) * Math.cos(el) * 26, Math.sin(el) * 26, fz + Math.cos(la0) * Math.cos(el) * 26); hemi.intensity = D[9] * 1.6; hemi.color.setRGB(...mixc(D[1], D[2], .7).map(v => v / 255), T.SRGBColorSpace); R.toneMappingExposure = D[10] * (Q.pos[1] > 20 ? 1.5 : 1.06); set(Q.h < 8 || Q.h > 17 ? 1.15 : D[9] * .6); const low = Q.h < 8 || Q.h > 17, ev = low && !see ? envs.dark : envs.light; if (scene.environment !== ev) { scene.environment = ev; M.envK = -1; } const nt0 = Math.max(1 - seg(Q.h, 4.4, 6), seg(Q.h, 18.8, 19.8)); rimL.color.setHex(nt0 > .5 ? 0x9db8ff : 0xffb469); rimR.color.copy(rimL.color); rimL.intensity = rimR.intensity = low && !see ? mix(1.1, .9, nt0) : 0; const bk = low && !see; M.red.clearcoat = bk ? .1 : 1; M.red.roughness = bk ? .62 : .34; M.red.emissive.setHex(0x9a1208); M.red.emissiveIntensity = bk ? .62 : 0; if (bk) M.red.envMapIntensity = .4; U.uBack.value = low && !see ? (1 - nt0) * .5 : 0;
    { const far = mixc(fogc, [10, 14, 12], see), dk = mixc(mixc(D[1], [26, 34, 58], .5), [3, 9, 7], see); F.hills.forEach((m, i) => { m.visible = Q.pos[1] < 20; m.material.uniforms.f.value.setRGB(...mixc(far, see ? [2, 6, 5] : far, 1).map(v => v / 255)); m.material.uniforms.c.value.setRGB(...mixc(see ? [2, 6, 5] : far, dk, see ? .5 : [.27, .38, .5, .62][i]).map(v => v / 255)); }); }
    v3.set(0, 0, -1).applyQuaternion(cam.quaternion); v3.y = 0; v3.normalize().multiplyScalar(5000).add(cam.position); v3.y = cam.position.y; v3.project(cam); let hy = cam.position.y > 20 ? -vh : cl((-v3.y * .5 + .5) * vh, -vh, vh * 1.4); const nt = [2, 6, 5], top = mixc(D[1], [1, 3, 3], see), mid = mixc(D[2], nt, see), ho = mixc(fogc, nt, see), gl = D[4] * (1 - see), w = Q.h > 12; v3.set(Math.sin(az), Q.se, Math.cos(az)).multiplyScalar(800).add(cam.position).project(cam); const sunX = v3.z < 1 ? (v3.x * .5 + .5) * vw : -vw * 2, sunY = v3.z < 1 ? (-v3.y * .5 + .5) * vh : hy, on = gl > .25 && v3.z < 1 && Q.pos[1] < 20 ? boota : 0, sr = vh * .062;
    { const u = SKY.u, c3 = (k, c) => k.value.setRGB(...c.map(v => v / 255)); c3(u.top, top); c3(u.mid, mid); c3(u.ho, ho); c3(u.w, mixc(D[3], [255, 186, 138], .6)); u.hy.value = hy / vh; u.sun.value.set(sunX / vw, sunY / vh, on); u.asp.value = vw / vh; u.t.value = U.uT.value; u.cl.value = see || Q.pos[1] > 20 ? 0 : 1; u.st.value = Math.max(1 - seg(Q.h, 4.4, 5.8), seg(Q.h, 18.9, 19.8)) * .8; u.inv.value.copy(cam.projectionMatrixInverse); u.cw.value.copy(cam.matrixWorld);
      const ins = sunX > -vw * .4 && sunX < vw * 1.4 ? 1 : 0; FILM.sun.set(sunX / vw, sunY / vh, on * ins * (mob ? .4 : id === 'top' ? .56 : .55)); c3(FILM.u.rc, mixc(D[5], [255, 146, 66], .75)); FILM.u.bl.value = see ? 1.5 : Q.pos[1] > 20 ? .12 : mix(.28, .38, gl); FILM.th.value = see ? .42 : .8; FILM.u.dof.value = FILM.lite || Q.pos[1] > 20 ? 0 : 1; FILM.near.value = see ? .8 : id === 'top' ? 2.3 : id === 'mind' ? 2.4 : 1.9; FILM.u.vg.value = see ? .6 : 1; FILM.u.gr.value = see ? .3 : 1;
      mist.visible = !see && Q.pos[1] < 20 && id !== 'mind'; mist.children.forEach((o, i) => { o.position.x = o.x0 + Math.sin(U.uT.value * .05 + i) * 4; o.material.opacity = (low ? .62 : .3) * boota; o.material.color.setRGB(...mixc(ho, D[3], .5).map(v => Math.min(1, v / 255 * 1.04))); }); }
    // Keep the large DOM headlines between the sky and the robot, as in the reference.
    // Film composition preserves world alpha; other chapters retain the shader sky.
    const behindType = id === 'top' || id === 'pehel';
    SKY.visible = !behindType;
    sky.style.background = behindType
      ? `linear-gradient(to bottom, ${css(D[1])}, ${css(D[2])} 44%, ${css(D[3])} 72%)`
      : 'none';
    dust.material.uniforms.c.value.setRGB(...mixc(D[3], [255, 240, 210], .4).map(v => v / 255));
  } else if (nite) { // the land at night, one light per farmer
    M.red.clearcoat = 1; M.red.emissiveIntensity = 0; scene.fog.density = 0; sun.color.setHex(0xffa45c); sun.target.position.set(0, 2, 0); sun.position.set(.6, -18, 7); sun.intensity = 2.4; hemi.intensity = .3; hemi.color.setHex(0x8fa6d8); rimL.color.setHex(0x9db8ff); rimR.color.setHex(0xffb469); rimL.intensity = 4; rimR.intensity = 3; R.toneMappingExposure = 1.1; set(1, 5); mist.visible = false;
    const u = seg(p, .1, .8); LT.showFarmers(farmers); LT.u.map.value = seg(p, .68, .8);
    // From this height lights overlap. Fewer drawn pixels per light means more overlap, so dim to keep the map equally bright on every screen.
    const pixelsPerUnit = canvas.height / (2 * Math.tan(cam.fov * Math.PI / 360) * cam.position.distanceTo(v3.set(...Q.tgt))); LT.u.dim.value = cl(.3 * (pixelsPerUnit / .41) ** 1.5, .15, 1.3);
    E.lights.style.setProperty('--rise', mob ? 0 : ez(seg(p, .45, .8)).toFixed(3)); LT.u.t.value = U.uT.value; const wm = u ** 3, hz = [mix(.066, .25, wm), mix(.078, .15, wm), mix(.135, .13, wm)]; LT.gu.hz.value.setRGB(...hz); v3.set(0, 0, -1).applyQuaternion(cam.quaternion); v3.y = 0; v3.normalize().multiplyScalar(3000).add(cam.position); v3.y = cam.position.y - 40; v3.project(cam);
    const k = SKY.u; k.top.value.setRGB(.008, .012, .035); k.mid.value.setRGB(.028, .038, .085); k.ho.value.setRGB(...hz); k.hy.value = -v3.y * .5 + .5; k.sun.value.set(0, 0, 0); k.asp.value = vw / vh; k.t.value = U.uT.value; k.cl.value = 0; k.st.value = 1; k.inv.value.copy(cam.projectionMatrixInverse); k.cw.value.copy(cam.matrixWorld); FILM.sun.z = 0; FILM.u.bl.value = 1.5; FILM.th.value = .22; FILM.u.dof.value = 0; FILM.u.vg.value = .9; FILM.u.gr.value = .35;
  } else {
    mist.visible = false; M.red.clearcoat = 1; M.red.roughness = .34; M.red.emissiveIntensity = 0; const q = drk ? Q.lit * boota : 1; scene.fog.density = 0; sun.color.set(0xffffff); sun.target.position.set(0, 0, -.6); sun.position.set(drk ? -6 : -7, 20, drk ? 7 : 12); sun.intensity = drk ? .5 * q : 1.15; hemi.intensity = drk ? .03 + .1 * q : .5; hemi.color.set(0xffffff); R.toneMappingExposure = 10 + (drk ? 1 : .98); set(drk ? .05 + .95 * q * q : .82, drk ? 2 : 3); const sweep = 0; rimL.color.setHex(0xdfe8ff); rimR.color.setHex(0xfff1e2); rimL.intensity = drk ? 1.6 + 1.6 * q + sweep : 0; rimR.intensity = drk ? (1.3 + 1.6 * q) * mix(1, .3 + .7 * seg(q, 0, .4), id === 'pehel' ? 1 : 0) : 0; floor.material.uniforms.k.value = .35 + .65 * q;
    const gx = 50 + (mob ? Q.mx : Q.ox) * 100; sky.style.background = drk ? `radial-gradient(ellipse 64vw 46vh at ${gx}% ${mob ? 58 : 66}%,rgba(58,62,72,${(.62 * q).toFixed(3)}),transparent 72%)` : 'radial-gradient(ellipse 62vw 60vh at 50% 56%,#fff 12%,#f5f5f7 78%)';
  }
  const nl = fld && !see ? Math.max(id === 'top' ? .75 : 0, seg(Q.h, 18.2, 19.4)) : 0; M.lamp.emissiveIntensity = drk || nite ? 5 : fld ? 1.2 + nl * 9 : 0; lampGlow.material.opacity = nl; lampGlow.scale.set(id === 'top' ? 1.5 : 2.6, id === 'top' ? .7 : 1.3, 1); spot.intensity = nl * (id === 'top' ? 3 : 9); spot.position.z = 1.15 + rig.position.z;  const bl = i => still ? .4 : Math.max(0, Math.sin(now * .003 + i * 1.57)) ** 8; glows.forEach((g, i) => { g.material.opacity = lgt ? 0 : bl(i) * (drk ? .55 : .35); }); M.amber.emissiveIntensity = .3 + bl(.5) * (lgt ? .3 : .9); ledGlow.forEach(g => { g.material.opacity = (lgt ? .12 : drk ? .55 : Q.pos[1] > 20 ? .2 : .4) * (1 - Q.ex); }); dust.visible = fld && !see && Q.pos[1] < 20; dust.material.uniforms.a.value = .3; spray.material.uniforms.c.value.setRGB(...mixc([255, 255, 255], D[5], .25).map(v => v / 255));
  // what the robot sees
  U.uSee.value = see;
  U.uScan.value = see ? Math.exp(ez(seg(scanProgress, .02, .24)) * 6.9) - .8 : 0; U.uRow.value = see ? win(scanProgress, .16, .24, .42, .54) : 0; U.uWeed.value = see ? ez(win(scanProgress, .3, .4, .56, .66)) : 0; leaf.visible = !!see && U.uScan.value > 1 && p > .16; if (leaf.visible) leaf.glow.material.opacity = seg(p, .56, .7) * (.35 + .25 * Math.sin(now * .004)) * see; pin(E.tleaf, leaf.position.x - .25, leaf.position.y + .29, leaf.position.z - .235, see && !mob ? win(p, .68, .76, .85, .93) : 0);
  // lines and labels
  const la = id === 'land' ? win(p, .18, .26, .56, .62) : 0; lines[0].m.opacity = la * .45; lines[1].m.opacity = la * ez(seg(p, .26, .48)); lines.forEach(g => g.visible = g.m.opacity > .01); pin(E.t61, -L / 2, .7, -L / 2, la); pin(E.t23, -L / 2 * .5618, .7, -L / 2 * .5618, la * seg(p, .4, .48));
  path.visible = id === 'mind'; path.material.uniforms.p.value = ez(seg(p, .06, .32));
  { const P = DR.g.position; const u = id === 'mind' ? win(p, .1, .2, .7, .85) : 0; pin(E.te1, 0, 1.2, .8, mob ? 0 : u); pin(E.te2, 0, 1.55, -2.7, mob ? 0 : u); }
  pinCue(E['cue-drone'], DR.g.position.x, DR.g.position.y, DR.g.position.z, id === 'spray' && !mob ? win(p, .12, .24, .67, .80) * vis : 0);
  pinCue(E['cue-pehel'], rig.position.x + .35, 1.15, rig.position.z + .15, id === 'pehel' && !mob ? win(p, .14, .28, .65, .82) * vis : 0);
  pinCue(E['cue-tool'], rig.position.x, .52, rig.position.z - 2.25, id === 'arms' && !mob ? win(p, .08, .17, .27, .34) * vis : 0);
  E.scrim.style.opacity = id === 'contact' ? 0 : nite ? seg(p, .82, .94) * .42 : fld && !see ? (id === 'land' ? mix(.0, 1, seg(p, .66, .8)) : 1) * seg(A.open, .5, 1) : 0; E.scrim.className = id === 'land' && p < .62 ? 'side' : ''; if (id === 'land' && p < .62) E.scrim.style.opacity = win(p, .12, .24, .52, .6);
  E.black.style.opacity = 0;
  const iris = $('#iris');
  const aperture = id === 'sense' ? 1 - win(p, .19, .26, .28, .37) : 1;
  iris.style.display = aperture < .999 && !still ? 'block' : 'none';
  // Keep a visible opening throughout the zoom into the eye.
  iris.style.setProperty('--aperture', (mix(4, 80, aperture)).toFixed(2) + 'vmax');
  // Balanced rendering avoids the full-resolution floating-point buffer and
  // repeated blur/ray passes. Geometry, lighting and vision overlays stay live.
  if ((fld || nite) && !FILM.lite) { FILM.u.t.value = still ? 0 : now * .001; FILM.render(scene, cam); } else { R.setRenderTarget(null); R.render(scene, cam); }
  // A short window of rendered frames avoids waiting several seconds to relieve GPU load.
  if (!still && !document.hidden) {
    sampleSeconds += rd;
    sampleFrames++;
    if (sampleSeconds >= 1 && sampleFrames >= 8) {
      const fps = sampleFrames / sampleSeconds;
      sampleSeconds = sampleFrames = 0;
      if (fps < 45 && !FILM.lite) {
        FILM.lite = true;
        F.g.children.forEach(o => { if (o.customDepthMaterial) o.castShadow = false; });
      } else if (fps < 42 && quality > .55) {
        quality = Math.max(.55, quality * .85);
        size();
      }
    }
  }
}

/* Chapter links use the same scroll geometry as direct wheel, touch and key input. */
let movement = 0, chapterTarget = null;
const playDay = $('#play-day');
const pauseDay = $('#pause-day');
let playing = false;
function stopMove() {
  cancelAnimationFrame(movement);
  if (chapterTarget !== null) {
    chapterTarget = null;
    scrollTo({ top: scrollY, behavior: 'instant' });
  }
  if (!playing) return;
  playing = false;
  pauseDay.hidden = true;
  playDay.setAttribute('aria-pressed', 'false');
}
playDay.addEventListener('click', () => {
  if (still) return;
  stopMove();
  playing = true;
  playDay.setAttribute('aria-pressed', 'true');
  pauseDay.hidden = false;
  pauseDay.focus({ preventScroll: true });
  let y = scrollY, previous = performance.now();
  function advance(now) {
    if (!playing) return;
    const seconds = Math.min(.15, (now - previous) / 1000);
    previous = now;
    y = Math.min(endY, y + seconds * (endY - secs.top.y) / 100);
    scrollTo(0, y);
    if (y < endY) movement = requestAnimationFrame(advance);
    else stopMove();
  }
  movement = requestAnimationFrame(advance);
});
pauseDay.addEventListener('click', stopMove);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopMove(); });
function go(y, instant = false) {
  stopMove();
  const target = cl(y, 0, endY);
  if (still || instant) {
    scrollTo({ top: target, behavior: 'instant' });
    sy = scrollY;
    return;
  }
  chapterTarget = target;
  scrollTo({ top: target, behavior: 'smooth' });
}
motionPreference.addEventListener('change', () => {
  still = motionPreference.matches;
  stopMove();
  sy = scrollY;
  layoutVersion++;
});
for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
  addEventListener(event, e => { if (!pauseDay.contains(e.target)) stopMove(); }, { passive: true });
}
function chapterY(id) {
  const q = secs[id] || secs.top;
  // Land on the first readable frame in the direction this chapter is approached.
  if (id === 'reach' || id === 'spray') return q.y + q.h - vh;
  if (id === 'land' || id === 'pehel') return q.y + .32 * (q.h - vh);
  return q.y;
}
function jumpToFragment() {
  const id = location.hash.slice(1);
  go(chapterY(id), true);
}
$$('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const id = link.hash.slice(1);
  if (!secs[id]) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  const y = chapterY(id);
  go(y);
  const target = id === 'contact' ? $('#who') : document.getElementById(id);
  if (!target.hasAttribute('tabindex') && target.tagName === 'SECTION') target.tabIndex = -1;
  target.focus({ preventScroll: true });
}));
addEventListener('popstate', jumpToFragment);

/* ---------------- one sentence, one button ---------------- */
{ const who = $('#who'), need = $('#need'), place = $('#place'), btn = $('#send'), note = $('#sent'), TEL = $('#form').dataset.tel, NICE = $('#form').dataset.telText, P = { // joining words, needs and the button that goes with each need
  farmer: ['I farm in', 'and I want to', [['book a drone spray', 'Book my spray'], ['buy a drone', 'Buy a drone'], ['get my drone repaired', 'Fix my drone'], ['hear first about Pehelwan', 'Tell me first']], 'your village'],
  dealer: ['My shop is in', 'and I want to', [['sell Mama drones', 'Become a dealer'], ['repair Mama drones', 'Become a service centre']], 'your town'],
  factory: ['My site is in', 'and I need help with', [['moving heavy loads', 'Put it on my floor'], ['cleaning floors and yards', 'Put it on my floor']], 'your city'],
  investor: ['I am based in', 'and I want to see', [['the deck', 'Send me the deck'], ['the machines', 'Show me the machines']], 'your city'],
  engineer: ['I live in', 'and I build', [['drones', 'Let me build it'], ['robot arms', 'Let me build it'], ['motors and batteries', 'Let me build it'], ['autonomy software', 'Let me build it']], 'your city'] };
  const fit = e => { const c = document.createElement('span'); c.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit'; c.textContent = e.tagName === 'SELECT' ? e.options[e.selectedIndex].text : e.value || e.placeholder; e.parentNode.append(c); e.style.width = Math.ceil(c.offsetWidth + (e.tagName === 'SELECT' ? 30 : 8)) + 'px'; c.remove(); };
  const act = () => { btn.textContent = P[who.value][2][need.selectedIndex][1]; note.textContent = ''; fit(need); };
  const upd = () => { const p = P[who.value]; $('#j1').textContent = p[0]; $('#j2').textContent = p[1]; need.replaceChildren(...p[2].map(t => new Option(t[0]))); place.placeholder = p[3]; act(); [who, place].forEach(fit); }; who.addEventListener('change', upd); need.addEventListener('change', act); place.addEventListener('input', () => fit(place)); upd(); need.selectedIndex = 3; act(); document.fonts && document.fonts.ready.then(() => [who, need, place].forEach(fit)); addEventListener('resize', () => [who, need, place].forEach(fit));
  const msg = () => `Hello Mama Robotics. I am ${who.options[who.selectedIndex].text}. ${$('#j1').textContent} ${place.value.trim()} ${$('#j2').textContent} ${need.value}.`;
  $('#form').addEventListener('submit', e => { e.preventDefault(); if (!place.value.trim()) { note.textContent = 'Add your place so we know where to come.'; place.focus(); return; } const m = msg(), phone = matchMedia('(pointer: coarse)').matches; const ok = () => note.textContent = phone ? `Press send in your messages app, or call ${NICE}.` : `Message copied. Send it to ${NICE}, or call the same number.`; (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(ok, () => note.textContent = `Send this to ${NICE}: ${m}`); if (phone) location.href = `sms:${TEL}?&body=${encodeURIComponent(m)}`; });
  $$('[data-need]').forEach(a => a.addEventListener('click', () => { who.value = a.dataset.who || 'farmer'; upd(); need.selectedIndex = +a.dataset.need; act(); })); }
// The first visit starts in the middle. Explicit chapter URLs start at that chapter.
history.scrollRestoration = 'manual';
measure();
jumpToFragment();
sy = scrollY;
let previousHero = secs.top.y;
function layoutChanged() {
  const atHero = Math.abs(scrollY - previousHero) <= 1;
  measure();
  if (atHero) scrollTo(0, secs.top.y);
  previousHero = secs.top.y;
}
addEventListener('resize', () => { layoutChanged(); if (R) size(); });
let userMoved = false;
for (const event of ['wheel', 'pointerdown', 'touchstart', 'keydown']) {
  addEventListener(event, () => { userMoved = true; }, { once: true, passive: true });
}
addEventListener('load', () => {
  layoutChanged();
  if (!userMoved) jumpToFragment();
});
document.fonts.ready.then(layoutChanged);
new ResizeObserver(layoutChanged).observe(document.body);
doc.classList.add('nogl');
requestAnimationFrame(frame);
// Paint the readable poster and chapter links before allocating the 3D scene.
requestAnimationFrame(() => setTimeout(async () => {
  try { await build(); if (R) doc.classList.remove('nogl'); }
  catch (error) { R = null; console.warn('Using the film stills:', error.message); }
}, 0));
canvas.addEventListener('webglcontextlost', () => { R = null; doc.classList.add('nogl'); });
