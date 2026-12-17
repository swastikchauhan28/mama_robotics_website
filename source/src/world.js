// The field: soil, crop, trees, weather and the machine's own view of it.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rnd } from './model.js';
export const ROW = 1.22, L = 58.56; // rows are planted 4 ft apart, the plot is 58 m a side: 0.34 hectares

export const U = { uT: { value: 0 }, uTravel: { value: 0 }, uKeep: { value: 1 }, uScan: { value: 0 }, uEye: { value: new T.Vector3(0, .75, 1.1) }, uFloor: { value: 0 }, uSee: { value: 0 }, uRow: { value: 0 }, uWeed: { value: 0 }, uLow: { value: 0 }, uWash: { value: new T.Vector3(0, 0, 0) }, uGrow: { value: 1 }, uBack: { value: 0 } };
const HEAD = `uniform float uT,uTravel,uKeep,uScan,uFloor,uSee,uRow,uWeed,uLow,uGrow,uBack;uniform vec3 uEye,uWash;\n#define ROW ${ROW}\n#define LEN ${L}\n
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float ridge(vec2 p){return (cos(6.2832*(p.x-ROW*.5)/ROW)*.055+(ns(p*3.1)-.5)*.05+(ns(p*9.)-.5)*.022)*(1.-uFloor);}\n`;
// everything outside the lens looks real; everything the scan has passed looks the way the robot reads it
const SCAN_F = (color, alpha = '1.') => `#include <fog_fragment>
 if(uScan>.001){float sd=distance(vW,uEye);float m=smoothstep(uScan,uScan-.25,sd)*uSee;vec3 vc=${color};vc*=exp(-sd*.032);gl_FragColor.rgb=mix(gl_FragColor.rgb,vc,m);float bd=exp(-abs(sd-uScan)*3.2)*step(uScan,44.)*uSee;gl_FragColor.rgb+=bd*vec3(.42,.75,.38);
 float pu=fract(uT*.16)*26.;gl_FragColor.rgb+=m*exp(-abs(sd-pu)*2.6)*vec3(.10,.22,.10)*smoothstep(26.,16.,pu);}`;
export function inject(mat, vs, fs, seen) {
  mat.onBeforeCompile = s => { Object.assign(s.uniforms, U);
    s.vertexShader = HEAD + 'varying vec3 vW;varying vec4 vA;\n' + (vs.head || '') + s.vertexShader; for (const k in vs) if (k !== 'head') s.vertexShader = s.vertexShader.replace(`#include <${k}>`, vs[k]);
    if (!vs.project_vertex) s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n\n#ifdef USE_INSTANCING\nvW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvW=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif\n');
    s.fragmentShader = HEAD + 'varying vec3 vW;varying vec4 vA;\n' + s.fragmentShader; for (const k in fs) s.fragmentShader = s.fragmentShader.replace(`#include <${k}>`, fs[k]); if (seen) s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', SCAN_F(seen)); };
  mat.customProgramCacheKey = () => JSON.stringify([vs, fs, seen]); return mat;
}

function bladeGeo(n, len, wid, spread, seed) { // a clump of arching cane leaves, with a crease and a tip
  const P = [], N = [], H = [], I = []; let v = 0; const S = 4;
  for (let i = 0; i < n; i++) { const a = i * 2.399 + rnd(i, seed) * .6, l = len * (.62 + rnd(i, seed + 1) * .5), sp = spread * (.35 + rnd(i, seed + 2) * .9) * (i < 3 ? .35 : 1), ca = Math.cos(a), sa = Math.sin(a), tw = (rnd(i, seed + 3) - .5) * .5;
    for (let k = 0; k <= S; k++) { const u = k / S, r = sp * l * (u * .35 + u * u * .95), y = l * (u * 1.18 - u * u * (.28 + sp * .55)), w = wid * Math.sin(Math.PI * Math.min(.96, .16 + u * .84)) * (u > .98 ? .05 : 1) * (1 - u * .35), bx = Math.cos(a + Math.PI / 2 + tw * u), bz = Math.sin(a + Math.PI / 2 + tw * u);
      for (const q of [-1, 0, 1]) { P.push(ca * r + bx * w * q, y - (q ? 0 : w * .42), sa * r + bz * w * q); N.push(-ca * .5 + bx * q * .55, .8, -sa * .5 + bz * q * .55); H.push(u, i / n); }
      if (k < S) { const b = v + k * 3; I.push(b, b + 1, b + 3, b + 1, b + 4, b + 3, b + 1, b + 2, b + 4, b + 2, b + 5, b + 4); } } v += (S + 1) * 3; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('aH', new T.Float32BufferAttribute(H, 2)); g.setIndex(I); return g;
}
function weedGeo() { const P = [], N = [], H = [], I = []; let v = 0; for (let i = 0; i < 13; i++) { const a = i * 2.399, r = .035 + i * .0085, y = .12 - i * .006, s = .062, ca = Math.cos(a), sa = Math.sin(a); const pt = (f, w, h) => { P.push(ca * (r + f * s * 1.5) - sa * w * s, y + h, sa * (r + f * s * 1.5) + ca * w * s); N.push(ca * .25, .95, sa * .25); H.push(.75, i / 13); }; pt(-.5, 0, -.02); pt(0, -.55, .012); pt(0, .55, .012); pt(.45, -.42, .006); pt(.45, .42, .006); pt(.9, 0, -.02); I.push(v, v + 2, v + 1, v + 1, v + 2, v + 4, v + 1, v + 4, v + 3, v + 3, v + 4, v + 5); v += 6; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('aH', new T.Float32BufferAttribute(H, 2)); g.setIndex(I); return g; }

function crop(geo, data, isWeed, M2) {
  const g = new T.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.setAttribute('iP', new T.InstancedBufferAttribute(new Float32Array(data), 4)); g.instanceCount = data.length / 4;
  const place = `float iz=mod(iP.y-uTravel+LEN*.5,LEN)-LEN*.5;float id=h1(iP.xz*7.3);vec2 xz=vec2(iP.x,iz);float ew=ns(xz*.7)*2.2-1.1;float lim=LEN*.5*uKeep;float alive=uKeep>.995?1.:smoothstep(lim+.5+ew*.4,lim-.5+ew*.4,max(abs(iP.x),abs(iz)));
   float path=uLow*(1.-smoothstep(.0,.5,abs(iP.x)));alive*=(1.-uFloor)*(1.-path)*smoothstep(.75,1.7,distance(cameraPosition,vec3(xz.x,.15,xz.y)));float sc=iP.w*alive*uGrow;float cr=cos(iP.z),sr=sin(iP.z);mat3 R=mat3(cr,0.,sr,0.,1.,0.,-sr,0.,cr);`;
  const pos = `vec3 transformed=R*position*sc;float sw=sin(uT*1.7+iP.x*.9+iz*.5)+.6*sin(uT*3.1+iP.x*2.+iz*1.3);transformed.x+=sw*.035*aH.x*aH.x*sc;transformed.z+=sw*.02*aH.x*aH.x*sc;vec2 dw=xz-uWash.xy;float wl=length(dw)+.001;float wf=uWash.z*exp(-wl*wl*.42)*aH.x*aH.x*sc*(.8+.35*sin(uT*17.+wl*9.+iP.x*5.));transformed.xz+=dw/wl*wf*.26;transformed.y-=wf*.13;transformed+=vec3(iP.x,ridge(vec2(iP.x,iz+uTravel))-.005,iz);vA=vec4(aH,id,alive);`;
  const head = 'attribute vec4 iP;attribute vec2 aH;\n';
  const m = inject(new T.MeshStandardMaterial({ color: 0xffffff, roughness: .62, side: T.DoubleSide }), { head, beginnormal_vertex: place + 'vec3 objectNormal=normalize(R*normal);', begin_vertex: pos }, { color_fragment: isWeed
    ? `#include <color_fragment>\ndiffuseColor.rgb=mix(vec3(.05,.14,.035),vec3(.14,.30,.08),vA.y);`
    : `#include <color_fragment>\nvec3 ca=mix(vec3(.035,.075,.018),vec3(.135,.30,.05),vA.x);ca=mix(ca,vec3(.34,.42,.11),smoothstep(.7,1.,vA.x)*.5);ca*=.78+vA.z*.5;diffuseColor.rgb=ca;`,
    emissivemap_fragment: `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.16*vA.x+vec3(.36,.42,.045)*uBack*vA.x*vA.x*(.5+.7*vA.z);` },
    isWeed ? `mix(vec3(.10,.26,.14),vec3(1.,.66,.16),uWeed)*(.75+.35*vA.y)` : `mix(vec3(.06,.24,.13),vec3(.74,1.,.62),max(vA.x,0.)*sqrt(max(vA.x,0.)))*(.8+.5*vA.z)*mix(1.,.5,uWeed)`);
  const o = new T.Mesh(g, m); o.frustumCulled = false; o.receiveShadow = true; o.castShadow = M2; o.customDepthMaterial = inject(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }), { head, begin_vertex: place + pos }, {}, null); return o;
}

export function field(low) {
  const g = new T.Group(), A = [], B = [], W = [], step = low ? .6 : .46, rows = Math.floor(L / ROW);
  for (let r = 0; r < rows; r++) for (let z = 0; z < L; z += step) { const i = r * 1000 + z * 10, x = (r - rows / 2 + .5) * ROW; (rnd(i, 5) < .5 ? A : B).push(x + (rnd(i, 1) - .5) * .09, z + (rnd(i, 2) - .5) * .14, rnd(i, 3) * 6.28, .8 + rnd(i, 4) * .5); }
  for (let i = 0; i < (low ? 260 : 520); i++) { const r = Math.floor(rnd(i, 61) * rows); W.push((r - rows / 2) * ROW + (rnd(i, 62) - .5) * .62 + (Math.abs(r - rows / 2) < .5 ? .34 : 0), rnd(i, 63) * L, rnd(i, 64) * 6.28, .9 + rnd(i, 65) * .8); }
  g.add(crop(bladeGeo(low ? 7 : 11, .37, .0105, 1.05, 3), A, false, !low), crop(bladeGeo(low ? 7 : 10, .33, .0112, 1.3, 40), B, false, !low), crop(weedGeo(), W, true, !low));
  // soil with real ridges
  const sg = new T.PlaneGeometry(64, 64, 320, low ? 60 : 80); sg.rotateX(-Math.PI / 2);
  const soilCol = `vec2 q=vec2(vW.x,vW.z+uTravel);float n=ns(q*2.2)*.5+ns(q*7.)*.3+ns(q*23.)*.35+ns(q*61.)*.28;vec3 so=mix(vec3(.052,.031,.019),vec3(.185,.118,.074),n*.78);float ry=cos(6.2832*(vW.x-ROW*.5)/ROW);so*=.84+.2*ry;
   float tr=smoothstep(.12,.06,abs(abs(vW.x)-.395))*step(vW.z,.2)*(1.-uFloor);float tc=step(.5,fract(q.y*7.+abs(abs(vW.x)-.395)*9.));so*=1.-tr*(.24+.22*tc);
   float ed=max(abs(vW.x),abs(vW.z));float lim=LEN*.5*uKeep;so=mix(so,so*vec3(1.18,1.1,1.02)+.012,step(lim,ed));
   vec3 fl=vec3(.30,.31,.31)*(.93+.1*ns(q*1.3)+.05*ns(q*40.));vec2 jt=abs(fract(vW.xz/2.6+.5)-.5)*2.6;fl*=1.-.4*smoothstep(.014,.006,min(jt.x,jt.y));float st=smoothstep(.06,.05,abs(abs(vW.x)-1.25));fl=mix(fl,vec3(.78,.52,.06),st*.85);float dc=length(vW-cameraPosition);float rm=abs(fract(vW.x/ROW)-.5)*ROW;float gk=smoothstep(.34,.1,rm)*(.75+.5*ns(q*2.6))*smoothstep(11.,34.,dc)*step(ed,lim+(ns(q*.7)*2.2-1.1)*.4);so=mix(so,vec3(.075,.165,.028)*(.8+.5*ns(q*.35)),clamp(gk,0.,1.)*.92);so=mix(so,fl,uFloor);`;
  const soil = new T.Mesh(sg, inject(new T.MeshStandardMaterial({ roughness: .96 }), {
    beginnormal_vertex: `vec2 q0=vec2(position.x,position.z+uTravel);float e0=.05;float hh=ridge(q0);vec3 objectNormal=normalize(vec3(hh-ridge(q0+vec2(e0,0.)),e0,hh-ridge(q0+vec2(0.,e0))));`,
    begin_vertex: `vec3 transformed=position;transformed.y+=hh;vA=vec4(hh,0.,0.,0.);` }, {
    color_fragment: `#include <color_fragment>\n${soilCol}\ndiffuseColor.rgb=so;`, roughnessmap_fragment: `float roughnessFactor=mix(.97,.42,uFloor);`,
    normal_fragment_maps: `{vec2 q=vec2(vW.x,vW.z+uTravel)*26.;float a=ns(q)+.6*ns(q*2.3);float b=ns(q+vec2(.35,0.))+.6*ns((q+vec2(.35,0.))*2.3);float c=ns(q+vec2(0.,.35))+.6*ns((q+vec2(0.,.35))*2.3);normal=normalize(normal+(viewMatrix*vec4(a-b,0.,a-c,0.)).xyz*(1.-uFloor)*.75*exp(-length(vW-cameraPosition)*.06));}` },
    `(vec3(.010,.024,.018)+vec3(.05,.13,.075)*smoothstep(.05,.0,abs(fract(vW.x/ROW)-.5)*ROW*.5-.0)*.0+vec3(.07,.17,.10)*smoothstep(.97,1.,cos(6.2832*(vW.z+uTravel)/.61))*.55+vec3(.09,.2,.12)*smoothstep(.965,1.,cos(6.2832*vW.x/(ROW*.5)))*.6+vec3(.5,.95,.5)*uRow*smoothstep(.034,.018,abs(abs(vW.x)-ROW*.5))*step(1.2,vW.z)*.9+vec3(.16,.34,.18)*uRow*step(abs(vW.x),ROW*.5)*step(1.2,vW.z)*.4)`));
  soil.receiveShadow = true; g.add(soil);
  // the land beyond: a patchwork of other people's farms
  const far = new T.Mesh(new T.CircleGeometry(520, 64), inject(new T.MeshStandardMaterial({ roughness: 1 }), {}, { color_fragment: `#include <color_fragment>
 vec2 c=vW.xz+vec2(0.,uTravel)*0.+vec2(ns(vW.zx*.011)*26.,ns(vW.xz*.013)*22.);float ba=(h1(floor(c/vec2(210.,170.)))-.5)*.5;c=mat2(cos(ba),-sin(ba),sin(ba),cos(ba))*c;vec2 bs=vec2(54.,40.);vec2 bi=floor(c/bs);float k0=h1(bi+3.1);bool fl=k0>.5;vec2 ff=fract(c/bs);float n=floor(2.+h1(bi+9.7)*4.99);float ac=fl?ff.x:ff.y,al=fl?ff.y:ff.x;float si=floor(ac*n);float k=h1(bi*7.3+si*1.7+.3);float fa=fract(ac*n);
 vec3 fc=k<.2?vec3(.145,.088,.05):k<.36?vec3(.205,.135,.078):k<.56?vec3(.055,.115,.03):k<.72?vec3(.085,.16,.035):k<.84?vec3(.15,.185,.05):k<.93?vec3(.235,.19,.075):vec3(.04,.082,.03);
 float dc=length(vW-cameraPosition),row=sin((fl?c.x:c.y)*(1.6+k*1.5))*exp(-dc*.0052);fc*=.84+.16*row+(ns(c*.16)-.5)*.34+(ns(c*.7)-.5)*.2;float wA=fl?bs.x/n:bs.y/n,bd=min(min(fa,1.-fa)*wA,min(al,1.-al)*(fl?bs.y:bs.x));fc=mix(vec3(.15,.12,.07)*(.8+.4*ns(c*.5)),fc,smoothstep(.35,1.25,bd));
 float tr=smoothstep(.66,.72,ns(c*.62+40.))*smoothstep(3.2,.8,bd)*step(.42,ns(c*.045+9.));fc=mix(fc,vec3(.026,.062,.02)*(.7+.7*ns(c*1.9)),tr);float cs=smoothstep(.42,.66,ns(vW.xz*.0075+uT*.012));fc*=mix(1.06,.62,cs*smoothstep(12.,60.,cameraPosition.y));diffuseColor.rgb=mix(fc,vec3(.30,.31,.31),uFloor);` }, `vec3(.010,.024,.018)`));
  far.rotation.x = -Math.PI / 2; far.position.y = -.12; far.receiveShadow = false; g.add(far);
  // Horizon trees use coarse crown facets; dense subdivisions are invisible
  // at this distance but were adding unnecessary triangles to every frame.
  const tg = []; for (let v = 0; v < 4; v++) { const bl = [], tall = v === 3; for (let i = 0; i < 46; i++) { const a = rnd(i, v) * 6.28, u = rnd(i, v + 6), h = tall ? 1.6 + u * 4.6 : 2 + u * 2.6, env = tall ? .75 * Math.sin(Math.PI * Math.min(1, .2 + u * .8)) : 1.9 * Math.sin(Math.PI * (.18 + u * .74)), r = Math.sqrt(rnd(i, v + 9)) * env, q0 = .34 + rnd(i, v + 4) * .42, q = new T.IcosahedronGeometry(q0, 0), p = q.attributes.position; for (let k = 0; k < p.count; k++) { const w = 1 + (rnd(Math.round(p.getX(k) * 90) + i, Math.round(p.getY(k) * 90) + Math.round(p.getZ(k) * 90)) - .5) * .9; p.setXYZ(k, p.getX(k) * w, p.getY(k) * w * .8, p.getZ(k) * w); } q.computeVertexNormals(); q.translate(Math.cos(a) * r, h, Math.sin(a) * r); bl.push(q.index ? q.toNonIndexed() : q); } const t = new T.CylinderGeometry(.07, .15, 2.6, 6).toNonIndexed(); t.translate(0, 1.2, 0); bl.push(t); tg.push(mergeGeometries(bl.map(b => { b.deleteAttribute('uv'); return b; }))); }
  const tm = inject(new T.MeshStandardMaterial({ color: 0x27351a, roughness: 1 }), { begin_vertex: 'vec3 transformed=position*vec3(1.,1.-uFloor,1.);' }, {}, `vec3(.05,.12,.08)`), trees = new T.Group(); g.add(trees);
  { const o = tm.onBeforeCompile; tm.onBeforeCompile = s => { o(s); s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', '{float ff=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,ff*.9);}'); }; }
  tg.forEach((q, v) => { const n = low ? 34 : 48, im = new T.InstancedMesh(q, tm, n), m = new T.Matrix4(), e = new T.Euler(), qu = new T.Quaternion(); for (let i = 0; i < n; i++) { const a = rnd(i, v + 70) * 6.28, r = 74 + rnd(i, v + 80) ** 1.25 * 190, s = .75 + rnd(i, v + 90) * .75; let x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 9) x += 14 * Math.sign(x || 1); e.set(0, rnd(i, v) * 6, 0); m.compose(new T.Vector3(x, -.1, z), qu.setFromEuler(e), new T.Vector3(s, s * (.85 + rnd(i, v + 5) * .4), s)); im.setMatrixAt(i, m); } im.frustumCulled = false; trees.add(im); });
  // the Deccan on the horizon: flat topped hills in layers of haze, then a low line of trees
  const hills = []; [[430, 41, .9, 0], [330, 27, 1.7, 1], [215, 8.5, 5, 2], [150, 4.4, 26, 3]].forEach(([r, h, f, k]) => { const n = k > 1 ? 900 : 360, P = [], Y = [], I = []; const ns = (x, q) => { const i = Math.floor(x), t = x - i, u = t * t * (3 - 2 * t), m = v => ((v % q) + q) % q; return rnd(m(i), k + 51) * (1 - u) + rnd(m(i + 1), k + 51) * u; };
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, q = Math.round(f * 12), x = i / n * q; let y = ns(x, q) * .62 + ns(x * 2, q * 2) * .26 + ns(x * 5, q * 5) * .12; y = k < 2 ? Math.min(.62, Math.max(0, (y - .3) * 2.1)) * 1.5 + ns(x * 9, q * 9) * .05 : .35 + y * .65 + (k === 3 ? (ns(x * 7, q * 7) - .5) * .4 : 0); for (const e of [0, 1]) { P.push(Math.sin(a) * r, e ? y * h : -4, Math.cos(a) * r); Y.push(e ? y : 0); } if (i < n) { const b = i * 2; I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); } }
    const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setAttribute('y', new T.Float32BufferAttribute(Y, 1)); q.setIndex(I); const m = new T.Mesh(q, new T.ShaderMaterial({ side: T.DoubleSide, depthWrite: false, uniforms: { c: { value: new T.Color() }, f: { value: new T.Color() } }, vertexShader: 'attribute float y;varying float v;void main(){v=y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 c,f;varying float v;void main(){gl_FragColor=vec4(mix(f,c,smoothstep(0.,.55,v)),1.);}' })); m.renderOrder = -9 + k; m.frustumCulled = false; m.k = k; hills.push(m); g.add(m); });
  return { g, trees, soil, hills };
}
