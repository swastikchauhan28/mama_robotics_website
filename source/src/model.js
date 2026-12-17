// Pehelwan and its tools, modelled in metres from the product photos. Front faces +z.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const V = (x, y, z) => new T.Vector3(x, y, z);
export const rnd = (i, j = 0) => { const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); };

function spangle() { // hot dip galvanised steel
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), d = g.createImageData(n, n), P = [];
  for (let i = 0; i < 150; i++) P.push([rnd(i, 1) * n, rnd(i, 2) * n, 226 + rnd(i, 3) * 13]);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let b = 1e9, v = 0; for (const p of P) { let dx = Math.abs(p[0] - x), dy = Math.abs(p[1] - y); dx = Math.min(dx, n - dx); dy = Math.min(dy, n - dy); const q = dx * dx + dy * dy; if (q < b) { b = q; v = p[2]; } } const k = (y * n + x) * 4, e = (rnd(x, y) - .5) * 12; d.data[k] = d.data[k + 1] = d.data[k + 2] = v + e; d.data[k + 3] = 255; }
  g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(4, 4); t.anisotropy = 8; return t;
}

export function materials() {
  const sp = spangle();
  return {
    red: new T.MeshPhysicalMaterial({ color: 0xb5140a, roughness: .34, metalness: .08, clearcoat: 1, clearcoatRoughness: .07 }),
    steel: new T.MeshStandardMaterial({ color: 0xd6dbdd, roughness: .48, metalness: .8, roughnessMap: sp, side: T.DoubleSide }),
    bar: new T.MeshStandardMaterial({ color: 0xc9cfd1, roughness: .36, metalness: .9 }),
    dark: new T.MeshStandardMaterial({ color: 0x23272a, roughness: .58, metalness: .25 }),
    grille: new T.MeshStandardMaterial({ color: 0x33393d, roughness: .5, metalness: .45 }),
    black: new T.MeshStandardMaterial({ color: 0x0b0c0d, roughness: .5, metalness: .1 }),
    rubber: new T.MeshStandardMaterial({ color: 0x17181a, roughness: .93, metalness: 0 }),
    rim: new T.MeshStandardMaterial({ color: 0xd5dadc, roughness: .34, metalness: .72 }),
    blue: new T.MeshStandardMaterial({ color: 0x1747a6, roughness: .45, metalness: .2 }),
    amber: new T.MeshStandardMaterial({ color: 0xff9a1f, emissive: 0xff8a12, emissiveIntensity: .7, roughness: .3 }),
    lens: new T.MeshPhysicalMaterial({ color: 0x05070c, roughness: .04, metalness: .2, clearcoat: 1, clearcoatRoughness: .02 }),
    lamp: new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff1d8, emissiveIntensity: 0, roughness: .3 }),
    green: new T.MeshStandardMaterial({ color: 0x101512, emissive: 0x8fe36a, emissiveIntensity: 1.4 }),
    white: new T.MeshPhysicalMaterial({ color: 0xe9ecec, roughness: .3, clearcoat: .6 }),
    crate: new T.MeshStandardMaterial({ color: 0x2f7d4f, roughness: .6 }),
    crate2: new T.MeshStandardMaterial({ color: 0xd8a13a, roughness: .65 }),
    brush: new T.MeshStandardMaterial({ color: 0x3f7fa6, roughness: .9 }),
    film: new T.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .16, roughness: .25, side: T.DoubleSide, depthWrite: false }),
    produce: new T.MeshStandardMaterial({ color: 0xc9572c, roughness: .55 }),
    carbon: new T.MeshPhysicalMaterial({ color: 0x1b1d20, roughness: .42, metalness: .35, clearcoat: .6, clearcoatRoughness: .2 }),
    shell: new T.MeshPhysicalMaterial({ color: 0xf1f2f0, roughness: .26, clearcoat: .9, clearcoatRoughness: .12 }),
    tank: new T.MeshPhysicalMaterial({ color: 0xf3f4ef, roughness: .5, clearcoat: .3, emissive: 0x8d9288, emissiveIntensity: .16 }),
    blade: new T.MeshStandardMaterial({ color: 0x1a1c1f, roughness: .5, metalness: .2, side: T.DoubleSide, transparent: true }),
    blur: new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { a: { value: .3 }, c: { value: new T.Color(0x20242a) } }, vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float a;uniform vec3 c;varying vec2 v;void main(){float r=length(v)*2.;gl_FragColor=vec4(c+smoothstep(.93,.98,r)*.35,a*(.45+.55*smoothstep(.1,.9,r))*smoothstep(1.,.985,r));}' }),
    tip: new T.MeshStandardMaterial({ color: 0xe2431a, roughness: .45 }),
    ledR: new T.MeshStandardMaterial({ color: 0x300000, emissive: 0xff2a18, emissiveIntensity: 3 }),
    ledG: new T.MeshStandardMaterial({ color: 0x003008, emissive: 0x35ff5e, emissiveIntensity: 2.4 }),
  };
}

const mesh = (g, m, p, parent) => { const o = new T.Mesh(g, m); if (p) o.position.copy(p); o.castShadow = o.receiveShadow = true; parent && parent.add(o); return o; };
const rbox = (w, h, d, r = .012) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
function beam(a, b, w, h, m, parent, r = .006) { const d = b.clone().sub(a), o = mesh(rbox(w, h, d.length(), r), m, a.clone().add(b).multiplyScalar(.5), parent); o.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(d, V(0, 0, 0), Math.abs(d.y) > d.length() * .99 ? V(0, 0, 1) : V(0, 1, 0))); return o; }
function tube(a, b, r, m, parent) { const d = b.clone().sub(a), o = mesh(new T.CylinderGeometry(r, r, d.length(), 18), m, a.clone().add(b).multiplyScalar(.5), parent); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return o; }
function panel(p, t, m, parent) { // four corners, given thickness
  const n = p[1].clone().sub(p[0]).cross(p[3].clone().sub(p[0])).normalize().multiplyScalar(t), a = [], u = []; const q = p.map(x => x.clone().add(n));
  const quad = (A, B, C, D) => { for (const x of [A, B, C, A, C, D]) a.push(x.x, x.y, x.z); u.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1); };
  quad(...p.slice().reverse()); quad(...q); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(p[i], p[j], q[j], q[i]); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(a, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.computeVertexNormals(); return mesh(g, m, null, parent);
}

function tyre(R, W, M, rimMat, parent) { // farm tyre with real chevron lugs
  const w = new T.Group(), pts = [], r0 = R * .57, hw = W / 2;
  [[r0, -hw * .72], [r0 + .012, -hw * .9], [R * .78, -hw], [R * .9, -hw * .93], [R * .945, -hw * .72], [R * .955, 0], [R * .945, hw * .72], [R * .9, hw * .93], [R * .78, hw], [r0 + .012, hw * .9], [r0, hw * .72]].forEach(p => pts.push(new T.Vector2(p[0], p[1])));
  const lat = new T.LatheGeometry(new T.SplineCurve(pts).getPoints(44), 64); lat.rotateZ(Math.PI / 2); mesh(lat, M.rubber, null, w);
  const L = [], N = 15; for (let i = 0; i < N; i++) for (const s of [-1, 1]) {
    const g = new RoundedBoxGeometry(W * .62, R * .13, R * .105, 1, .008), m = new T.Matrix4(), a = (i + (s > 0 ? .5 : 0)) / N * Math.PI * 2;
    m.makeRotationX(a).multiply(new T.Matrix4().makeTranslation(s * W * .235, R * .955, 0)).multiply(new T.Matrix4().makeRotationY(s * .62)).multiply(new T.Matrix4().makeRotationZ(-s * .16)); g.applyMatrix4(m); L.push(g);
    const e = new RoundedBoxGeometry(W * .1, R * .17, R * .1, 1, .006); e.applyMatrix4(new T.Matrix4().makeRotationX(a + s * .0 + .085 * 1).multiply(new T.Matrix4().makeTranslation(s * W * .475, R * .88, 0))); L.push(e);
  } mesh(mergeGeometries(L), M.rubber, null, w);
  for (const s of [-1, 1]) { const q = [[0, .25], [R * .13, .25], [R * .15, .34], [R * .3, .36], [R * .33, .3], [R * .42, .28], [R * .46, .5], [R * .55, .62], [R * .585, .8], [R * .6, .8]].map(p => new T.Vector2(p[0], p[1] * W * .5)); const g = new T.LatheGeometry(q, 48); g.rotateZ(-Math.PI / 2 * s); const o = mesh(g, rimMat, null, w); o.material = rimMat; o.material.side = T.DoubleSide;
    for (let i = 0; i < 5; i++) { const b = mesh(new T.CylinderGeometry(R * .035, R * .035, .012, 6), M.bar, V(s * W * .19, Math.cos(i * 1.2566) * R * .225, Math.sin(i * 1.2566) * R * .225), w); b.rotation.z = Math.PI / 2; }
    const h = mesh(new T.CylinderGeometry(R * .1, R * .12, W * .12, 24), M.bar, V(s * W * .17, 0, 0), w); h.rotation.z = Math.PI / 2; }
  parent.add(w); return w;
}

export function pehelwan(M) {
  const g = new T.Group(), wheels = [], R = .3;
  // body: side profile with wheel arches, extruded across
  const s = new T.Shape(), hw = .385, P = (z, y) => [z, y];
  s.moveTo(...P(1.085, .555)); s.lineTo(...P(.93, .66)); s.lineTo(...P(.44, .705)); s.lineTo(...P(-.865, .675)); s.lineTo(...P(-.885, .575)); s.lineTo(...P(-.8, .55));
  s.absarc(-.633, .3, .352, 2.1, .78, true); s.lineTo(...P(-.33, .335)); s.lineTo(...P(.24, .335)); s.lineTo(...P(.3, .42)); s.absarc(.633, .3, .352, 2.75, .62, true); s.lineTo(...P(1.02, .37)); s.closePath();
  const bg = new T.ExtrudeGeometry(s, { depth: hw * 2 - .03, bevelEnabled: true, bevelThickness: .015, bevelSize: .014, bevelSegments: 4, curveSegments: 28 }); bg.translate(0, 0, -hw + .015); bg.rotateY(-Math.PI / 2); mesh(bg, M.red, null, g);
  for (const x of [-1, 1]) { const p = mesh(rbox(.012, .13, .44, .01), M.red, V(x * (hw + .012), .485, -.02), g); p.material = M.red; mesh(rbox(.008, .02, .1, .004), M.dark, V(x * (hw + .019), .52, .1), g); }
  // front plate with pressed slots
  const f = new T.Group(); f.position.set(0, .452, 1.066); f.rotation.x = .19; g.add(f);
  mesh(rbox(.63, .235, .03, .014), M.grille, null, f); for (let i = 0; i < 6; i++) mesh(rbox(.024, .125, .012, .01), M.black, V(-.235 + i * .094, -.022, .0145), f);
  mesh(rbox(.14, .024, .012, .011), M.black, V(0, .078, .014), f); mesh(rbox(.11, .011, .01, .005), M.lamp, V(0, .078, .018), f);
  for (const x of [-1, 1]) { const b = mesh(rbox(.075, .235, .05, .02), M.red, V(x * .345, 0, -.016), f); b.rotation.y = x * .45; for (const y of [-.09, .09]) { const k = mesh(new T.CylinderGeometry(.008, .008, .01, 10), M.bar, V(x * .295, y, .016), f); k.rotation.x = Math.PI / 2; } }
  // battery, axles, underbody
  mesh(rbox(.5, .15, .62, .02), M.blue, V(0, .33, -.02), g); mesh(rbox(.42, .12, 1.5, .02), M.dark, V(0, .4, 0), g);
  for (const z of [.633, -.633]) { const a = mesh(new T.CylinderGeometry(.035, .035, .72, 16), M.dark, V(0, R, z), g); a.rotation.z = Math.PI / 2; for (const x of [-1, 1]) { const w = tyre(R, .19, M, M.rim, g); w.position.set(x * .395, R, z); wheels.push(w); } }
  // sensor head
  const c = new T.Group(); c.position.set(0, .735, .9); g.add(c); mesh(rbox(.15, .1, .13, .014), M.dark, V(0, 0, 0), c); mesh(rbox(.17, .014, .17, .006), M.dark, V(0, .055, .016), c); mesh(rbox(.05, .04, .06, .01), M.dark, V(0, -.055, 0), c);
  const ring = mesh(new T.TorusGeometry(.031, .006, 12, 36), M.bar, V(0, 0, .067), c), lens = mesh(new T.SphereGeometry(.029, 28, 18, 0, 6.3, 0, 1.25), M.lens, V(0, 0, .052), c); lens.rotation.x = Math.PI / 2;
  mesh(new T.SphereGeometry(.0045, 10, 8), M.green, V(.052, .03, .067), c);
  const beacons = []; for (const x of [-.285, .285]) { const b = new T.Group(); b.position.set(x, .69, .865); g.add(b); mesh(new T.CylinderGeometry(.043, .05, .03, 24), M.black, V(0, .01, 0), b); mesh(new T.CylinderGeometry(.036, .038, .05, 24), M.amber, V(0, .05, 0), b); mesh(new T.CylinderGeometry(.0375, .0375, .012, 24), M.black, V(0, .05, 0), b); mesh(new T.CylinderGeometry(.03, .038, .032, 24), M.black, V(0, .091, 0), b); beacons.push(b); }
  // cargo bed
  const bed = new T.Group(); bed.position.set(0, .7, -.87); g.add(bed); const y0 = 0, y1 = .455, W = .4, zf0 = 1.31, zf1 = 1.325, zr0 = 0, zr1 = -.235, yr = .49;
  const A = x => V(x * W, y0, zf0), B = x => V(x * (W + .012), y1, zf1), C = x => V(x * (W + .012), yr, zr1), D = x => V(x * W, y0, zr0), th = .006;
  panel([A(-1), A(1), B(1), B(-1)], th, M.steel, bed); panel([D(1), D(-1), C(-1), C(1)], th, M.steel, bed); panel([A(1), D(1), C(1), B(1)], th, M.steel, bed); panel([D(-1), A(-1), B(-1), C(-1)], th, M.steel, bed); panel([D(-1), D(1), A(1), A(-1)], th, M.steel, bed);
  const e = .034; for (const x of [-1, 1]) { beam(A(x), B(x), e, e, M.bar, bed); beam(D(x), C(x), e, e, M.bar, bed); beam(B(x), C(x), e, e, M.bar, bed); beam(A(x), D(x), e * .9, e * .9, M.bar, bed); const m0 = A(x).lerp(D(x), .47), m1 = B(x).lerp(C(x), .41); beam(m0, m1, e * .9, e * .9, M.bar, bed); for (const p of [A(x), B(x), D(x), C(x)]) for (const q of [0, 1]) { const k = mesh(new T.CylinderGeometry(.005, .005, .006, 8), M.dark, p.clone().add(V(x * .019, (p.y > .2 ? -.03 : .03) * (1 + q), q ? -.01 : .01)), bed); k.rotation.z = Math.PI / 2; } }
  beam(B(-1), B(1), e, e, M.bar, bed); beam(C(-1), C(1), e, e, M.bar, bed); beam(A(-1), A(1), e * .9, e * .9, M.bar, bed); beam(D(-1), D(1), e * .9, e * .9, M.bar, bed);
  // deck used when the bed is off
  const deck = new T.Group(); deck.position.set(0, .705, -.2); g.add(deck); mesh(rbox(.8, .03, 1.34, .01), M.grille, null, deck); for (let i = 0; i < 6; i++) mesh(rbox(.74, .008, .02, .003), M.dark, V(0, .018, -.55 + i * .22), deck);
  // hitch
  beam(V(0, .56, -.82), V(0, .56, -1.14), .07, .06, M.bar, g); const bl = mesh(new T.SphereGeometry(.045, 20, 14), M.dark, V(0, .56, -1.16), g);
  return { g, wheels, bed, deck, beacons, cam: c };
}

export function tools(M) {
  const out = {}, add = k => (out[k] = { g: new T.Group(), spin: [], arms: [] });
  { // weeder
    const t = add('weeder'), g = t.g, zc = -2.34; beam(V(0, .56, -1.16), V(0, .56, -1.75), .06, .055, M.bar, g); beam(V(-.3, .5, -1.72), V(.3, .5, -1.72), .06, .06, M.bar, g); for (const x of [-1, 1]) beam(V(x * .3, .5, -1.7), V(x * .3, .46, -2.2), .05, .05, M.dark, g);
    mesh(rbox(.46, .2, .9, .03), M.dark, V(0, .5, -2.16), g);
    for (const x of [-1, 1]) { const s = new T.Shape(); s.moveTo(-.32, 0); s.lineTo(-.32, .2); s.quadraticCurveTo(-.3, .3, -.16, .33); s.lineTo(.26, .36); s.quadraticCurveTo(.4, .35, .42, .2); s.lineTo(.42, 0); s.closePath(); const q = new T.ExtrudeGeometry(s, { depth: .2, bevelEnabled: true, bevelThickness: .025, bevelSize: .025, bevelSegments: 5, curveSegments: 14 }); q.rotateY(-Math.PI / 2); const o = mesh(q, M.red, V(x * .245 + .1, .56, -2.2), g); }
    mesh(rbox(.2, .5, .62, .03), M.dark, V(0, .78, -2.2), g); mesh(rbox(.16, .46, .2, .016), M.grille, V(0, 1.04, -2.42), g); mesh(rbox(.18, .15, .18, .012), M.dark, V(0, 1.28, -2.42), g); const ln = mesh(new T.SphereGeometry(.034, 20, 14), M.lens, V(0, 1.28, -2.505), g); mesh(new T.SphereGeometry(.007, 8, 8), M.green, V(.05, 1.32, -2.512), g);
    for (const x of [-1, 1]) { const w = tyre(.3, .17, M, M.dark, g); w.position.set(x * .5, .3, zc); t.spin.push(w); }
    const s = new T.Shape(); s.moveTo(-.3, 0); s.lineTo(-.22, .28); s.lineTo(.22, .24); s.lineTo(.26, 0); s.closePath(); const q = new T.ExtrudeGeometry(s, { depth: .86, bevelEnabled: true, bevelThickness: .015, bevelSize: .015, bevelSegments: 3 }); q.rotateY(Math.PI / 2); mesh(q, M.grille, V(-.43, .42, -2.86), g); mesh(new T.CylinderGeometry(.022, .022, .05, 16), M.amber, V(.3, .73, -2.8), g);
    for (const x of [-1, 1]) { tube(V(x * .42, .46, -2.62), V(x * .7, .44, -2.9), .026, M.dark, g); tube(V(x * .7, .44, -2.88), V(x * .7, .44, -3.5), .026, M.dark, g); tube(V(x * .7, .46, -3.46), V(x * .7, .2, -3.52), .018, M.dark, g); const w = new T.Group(); const r = mesh(new T.TorusGeometry(.105, .04, 14, 36), M.rubber, null, w); r.rotation.y = Math.PI / 2; const h = mesh(new T.CylinderGeometry(.07, .07, .04, 20), M.bar, null, w); h.rotation.z = Math.PI / 2; w.position.set(x * .7, .145, -3.52); g.add(w); t.spin.push(w); }
    tube(V(-.72, .44, -3.1), V(.72, .44, -3.1), .024, M.dark, g); tube(V(-.72, .44, -3.4), V(.72, .44, -3.4), .02, M.dark, g);
    for (let i = 0; i < 7; i++) { const x = -.54 + i * .18; beam(V(x, .45, -3.1), V(x, .2, -3.16), .03, .02, M.red, g); const b = mesh(new T.ConeGeometry(.03, .1, 4), M.bar, V(x, .13, -3.17), g); b.rotation.x = Math.PI; }
  }
  { // harvest for the tipping bed
    const t = add('bed'); t.fruit = []; const geo = new T.SphereGeometry(.06, 18, 14); for (let i = 0; i < 90; i++) { const o = mesh(geo, i % 5 ? M.produce : M.crate, V((rnd(i, 1) - .5) * .66, .05 + rnd(i, 2) * .36 + .02, .12 + rnd(i, 3) * 1.1)); o.scale.setScalar(.85 + rnd(i, 4) * .5); t.fruit.push(o); } }
  { // robotic arms over hanging gutters
    const t = add('arms'), g = t.g; const mk = (x, z, side) => { const a = new T.Group(); a.position.set(x, .72, z); g.add(a); mesh(new T.CylinderGeometry(.1, .12, .08, 32), M.dark, V(0, .04, 0), a); const j0 = new T.Group(); j0.position.y = .08; a.add(j0); mesh(new T.CylinderGeometry(.075, .085, .13, 32), M.white, V(0, .065, 0), j0);
      const link = (parent, y, len, r) => { const j = new T.Group(); j.position.y = y; parent.add(j); const k = mesh(new T.CylinderGeometry(r * 1.35, r * 1.35, r * 3, 28), M.dark, null, j); k.rotation.z = Math.PI / 2; mesh(new T.CapsuleGeometry(r, len - r, 8, 24), M.white, V(0, len / 2, 0), j); return j; };
      const j1 = link(j0, .17, .5, .05), j2 = link(j1, .5, .44, .04), j3 = new T.Group(); j3.position.y = .44; j2.add(j3); const k = mesh(new T.CylinderGeometry(.05, .05, .11, 24), M.dark, null, j3); k.rotation.z = Math.PI / 2; mesh(new T.CylinderGeometry(.03, .034, .1, 20), M.red, V(0, .08, 0), j3); for (const s of [-1, 1]) { beam(V(s * .028, .12, 0), V(s * .04, .19, 0), .014, .02, M.dark, j3); beam(V(s * .04, .19, 0), V(s * .016, .25, 0), .012, .018, M.bar, j3); }
      t.arms.push({ j0, j1, j2, j3, side }); }; mk(.16, .18, 1); mk(-.16, -.52, -1);
    mesh(rbox(.26, .3, .2, .03), M.dark, V(0, .88, -.14), g); }
  { const t = add('load'), g = t.g; for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) { if (y === 2 && z === 2) continue; const c = new T.Group(); c.position.set((rnd(y, z) - .5) * .03, .72 + y * .29 + .14, .2 - z * .42); g.add(c); const m = (y + z) % 2 ? M.crate : M.crate2; mesh(rbox(.66, .26, .39, .02), m, null, c); for (const q of [-1, 1]) { mesh(rbox(.68, .03, .41, .01), m, V(0, q * .115, 0), c); mesh(rbox(.2, .045, .012, .01), M.black, V(0, .03, q * .196), c); } for (const q of [-1, 1]) mesh(rbox(.012, .045, .14, .01), M.black, V(q * .332, .03, 0), c); } }
  { const t = add('clean'), g = t.g; beam(V(0, .56, -1.16), V(0, .5, -1.7), .06, .055, M.bar, g); mesh(rbox(1.02, .46, .78, .07), M.red, V(0, .62, -2.06), g); mesh(rbox(1.06, .16, .84, .04), M.dark, V(0, .33, -2.06), g); mesh(rbox(.5, .02, .34, .01), M.dark, V(0, .86, -2.02), g); mesh(new T.CylinderGeometry(.05, .06, .05, 20), M.amber, V(.36, .88, -1.8), g);
    for (const x of [-1, 1]) { const w = tyre(.2, .12, M, M.rim, g); w.position.set(x * .48, .2, -1.86); t.spin.push(w); }
    const L = []; for (let i = 0; i < 420; i++) { const b = new T.BoxGeometry(.008, .13, .008); b.applyMatrix4(new T.Matrix4().makeRotationX(i * 2.399).multiply(new T.Matrix4().makeTranslation((i / 420 - .5) * 1.2, .12, 0))); L.push(b); } const b = new T.Group(); mesh(mergeGeometries(L), M.brush, null, b); const r = mesh(new T.CylinderGeometry(.075, .075, 1.22, 24), M.dark, null, b); r.rotation.z = Math.PI / 2; b.position.set(0, .19, -2.66); g.add(b); t.brush = b; for (const x of [-1, 1]) beam(V(x * .56, .4, -2.3), V(x * .63, .2, -2.66), .04, .06, M.dark, g); mesh(rbox(1.24, .03, .34, .012), M.red, V(0, .37, -2.64), g); }
  return out;
}

// The spray drone: six rotors, carbon arms, white tank, nozzles under the motors. Modelled from Mama's own field photos.
export function drone(M) {
  const g = new T.Group(), parts = [], props = [], leds = [], nozzles = [], RM = .76, piece = (x, y, z) => { const p = new T.Group(); g.add(p); parts.push({ o: p, v: V(x, y, z) }); return p; };
  const hex = (r, h, b = .02) => { const s = new T.Shape(); for (let i = 0; i < 12; i++) { const a = Math.floor(i / 2) * Math.PI / 3 + (i % 2 ? .3 : -.3) + Math.PI / 6 + Math.PI / 6, x = Math.cos(a) * r, y = Math.sin(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); } s.closePath(); const q = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 4 }); q.rotateX(-Math.PI / 2); return q; };
  { const p = piece(0, 0, 0); mesh(hex(.23, .05, .008), M.dark, V(0, -.03, 0), p); mesh(hex(.2, .012, .004), M.carbon, V(0, -.06, 0), p); mesh(rbox(.17, .07, .1, .014), M.black, V(0, -.055, .2), p); for (const x of [-.04, .04]) mesh(new T.SphereGeometry(.013, 14, 10), M.green, V(x, -.05, .251), p); }
  { const p = piece(0, .42, 0), A = .2, B = .235, H = .12, top = (x, z) => H * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(x / A), 2.7) - Math.pow(Math.abs(z / B), 2.7)), .52), N = 72, K = 22, P = [], I = []; // smooth moulded canopy
    for (let k = 0; k <= K; k++) for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), r = Math.sin(k / K * Math.PI / 2), f = r / Math.pow(Math.pow(Math.abs(c), 2.7) + Math.pow(Math.abs(q), 2.7), 1 / 2.7), x = c * f * A, z = q * f * B; P.push(x, k === K ? -.012 : top(x * .9995, z * .9995), z); if (k < K && i < N) { const b = k * (N + 1) + i; I.push(b, b + 1, b + N + 1, b + 1, b + N + 2, b + N + 1); } }
    const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setIndex(I); q.computeVertexNormals(); const sh = mesh(q, M.shell, V(0, .035, 0), p); sh.material.side = T.DoubleSide;
    for (const [x0, x1] of [[-.034, -.012], [.012, .034]]) { const a = [], ix = [], n = 40; for (let k = 0; k <= n; k++) { const z = (k / n * 2 - 1) * B * .93; for (const x of [x0, x1]) a.push(x, top(x, z) + .0016, z); if (k < n) { const b = k * 2; ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); } } const g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.Float32BufferAttribute(a, 3)); g2.setIndex(ix); g2.computeVertexNormals(); mesh(g2, M.red, V(0, .035, 0), p); }
    tube(V(-.15, .02, -.15), V(-.15, .2, -.15), .007, M.black, p); mesh(new T.CylinderGeometry(.036, .042, .02, 28), M.shell, V(-.15, .205, -.15), p); }
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6, c = Math.cos(a), s = Math.sin(a), at = (r, y) => V(c * r, y, s * r), p = piece(c * .34, .02, s * .34);
    tube(at(.2, 0), at(RM, 0), .0165, M.carbon, p); tube(at(.2, 0), at(.3, 0), .027, M.black, p); tube(at(.34, 0), at(.4, 0), .026, M.black, p); tube(at(.355, 0), at(.365, 0), .0275, M.red, p); tube(at(RM - .09, 0), at(RM + .01, 0), .024, M.black, p);
    const m = new T.Group(); m.position.copy(at(RM, 0)); p.add(m); mesh(new T.CylinderGeometry(.044, .04, .05, 28), M.black, V(0, .005, 0), m); mesh(new T.CylinderGeometry(.0455, .0455, .008, 28), M.red, V(0, .036, 0), m); mesh(new T.CylinderGeometry(.043, .0445, .026, 28), M.dark, V(0, .053, 0), m); mesh(new T.CylinderGeometry(.0455, .0455, .005, 28), M.red, V(0, .0685, 0), m);
    const front = s > .3 || (Math.abs(s) < .1 && 0), lm = front ? M.ledR : M.ledG, led = mesh(rbox(.022, .018, .012, .004), lm, V(c * .047, .004, s * .047), m); led.rotation.y = -a + Math.PI / 2; leds.push({ m, front });
    const pr = new T.Group(); pr.position.set(0, .088, 0); m.add(pr); mesh(new T.CylinderGeometry(.018, .018, .02, 16), M.black, null, pr);
    for (const q of [0, Math.PI]) { const b = new T.PlaneGeometry(.335, .05, 14, 2), P = b.attributes.position; for (let k = 0; k < P.count; k++) { const u = P.getX(k) / .335 + .5, w = P.getY(k) * (.5 + 1.1 * Math.sin(Math.PI * Math.min(.94, .12 + u * .8))), tw = .42 - u * .3; P.setXYZ(k, .012 + u * .325, w * Math.sin(tw) * 1.2 + u * u * .012, w * Math.cos(tw)); } b.computeVertexNormals(); const o = mesh(b, M.blade, null, pr); o.rotation.y = q; }
    const disc = new T.Mesh(new T.CircleGeometry(.335, 48), M.blur); disc.rotation.x = -Math.PI / 2; disc.position.set(0, .09, 0); m.add(disc); props.push({ o: pr, d: i % 2 ? 1 : -1 });
    if (Math.abs(s) > .3) { tube(at(RM, -.02), at(RM, -.215), .0085, M.black, p); mesh(new T.CylinderGeometry(.015, .015, .03, 14), M.black, at(RM, -.2), p); mesh(new T.CylinderGeometry(.018, .012, .036, 14), M.tip, at(RM, -.236), p); nozzles.push(at(RM, -.26)); } }
  { const p = piece(0, -.1, 0); for (const x of [-1, 1]) { for (const z of [-.11, .11]) { tube(V(x * .15, -.05, z), V(x * .29, -.5, z * 1.5), .0125, M.black, p); tube(V(x * .19, -.165, z * 1.14), V(x * .2, -.2, z * 1.17), .019, M.dark, p); } tube(V(x * .295, -.505, -.33), V(x * .295, -.505, .33), .0135, M.carbon, p); for (const z of [-1, 1]) tube(V(x * .295, -.505, z * .2), V(x * .295, -.505, z * .37), .021, M.rubber, p); } }
  { const p = piece(0, -.52, 0), q = new RoundedBoxGeometry(.33, .2, .44, 6, .05), a = q.attributes.position; for (let i = 0; i < a.count; i++) { const y = a.getY(i), k = (y + .1) / .2, z = a.getZ(i); a.setX(i, a.getX(i) * (.74 + k * .3) * (1 - .05 * Math.max(0, Math.sin(z * 30)))); a.setZ(i, z * (.86 + k * .14)); } q.computeVertexNormals(); mesh(q, M.tank, V(0, -.25, 0), p); mesh(new T.CylinderGeometry(.06, .06, .03, 32), M.black, V(0, -.142, -.12), p); for (const z of [-.02, .1]) mesh(rbox(.345, .204, .02, .03), M.black, V(0, -.249, z), p); mesh(rbox(.1, .07, .07, .012), M.dark, V(0, -.36, .05), p); }
  { const p = piece(0, .18, -.5); mesh(rbox(.16, .1, .2, .014), M.dark, V(0, -.105, -.03), p); mesh(rbox(.164, .02, .204, .006), M.red, V(0, -.085, -.03), p); tube(V(.03, -.08, -.13), V(.05, -.05, -.17), .006, M.red, p); }
  { const p = piece(0, -.12, .5); tube(V(-.09, -.3, .28), V(.09, -.3, .28), .045, M.black, p); beam(V(0, -.2, .2), V(0, -.29, .27), .04, .03, M.dark, p); mesh(rbox(.07, .05, .05, .01), M.dark, V(0, -.2, .235), p); const l = mesh(new T.SphereGeometry(.018, 20, 14), M.lens, V(0, -.2, .257), p); }
  const setEx = k => { for (const p of parts) p.o.position.copy(p.v).multiplyScalar(k); };
  return { g, parts, props, leds, nozzles, setEx };
}
const cl01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
