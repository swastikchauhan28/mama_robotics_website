// The film camera: a sky with lit cloud, light rays, bloom, lens blur on what is too close, colour grade, vignette and grain.
import { MAHARASHTRA, GUJARAT } from './states.js';
import * as T from 'three';
const FSQ = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const NOISE = `float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;

export function makeSky() {
  const u = { top: { value: new T.Color() }, mid: { value: new T.Color() }, ho: { value: new T.Color() }, hy: { value: .5 }, sun: { value: new T.Vector3(0, 0, 0) }, asp: { value: 1 }, t: { value: 0 }, cl: { value: 0 }, st: { value: 0 }, w: { value: new T.Color() }, inv: { value: new T.Matrix4() }, cw: { value: new T.Matrix4() } };
  const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: u, vertexShader: FSQ, fragmentShader: `varying vec2 v;uniform vec3 top,mid,ho,sun,w;uniform float hy,asp,t,cl,st;uniform mat4 inv,cw;${NOISE}
  void main(){float y=1.-v.y,d=hy-y;vec3 c=d<0.?ho:d<.34?mix(ho,mid,smoothstep(0.,.34,d)):mix(mid,top,smoothstep(.34,.98,d));vec4 q=inv*vec4(v*2.-1.,1.,1.);vec3 r=normalize((cw*vec4(q.xyz/q.w,0.)).xyz);
   vec2 sd=(vec2(v.x,y)-sun.xy)*vec2(asp,1.);float sl=length(sd);
   if(cl>0.&&r.y>.004){vec2 p=r.xz/(r.y+.11);float warp=fb(p*.55+3.);float n=fb(vec2(p.x*.5+warp*1.5,p.y*1.9)+vec2(t*.006,0.))*.72+fb(vec2(p.x*1.7,p.y*5.2)+warp*2.)*.34;float a=smoothstep(.5,.86,n)*smoothstep(.004,.09,r.y)*smoothstep(.95,.35,r.y)*cl;float lit=exp(-sl*2.1)*step(.001,sun.z);float edge=smoothstep(.5,.62,n)-smoothstep(.62,.9,n);vec3 k=mix(mix(c*.86,mid,.35),w,.28+.62*lit+.2*edge);c=mix(c,k,a*.78);}
   if(st>0.&&r.y>0.){vec2 g=vec2(atan(r.x,r.z)*120.,r.y*150.);vec2 i=floor(g),f=fract(g)-.5;float k=h2(i);vec2 o=(vec2(h2(i+7.),h2(i+13.))-.5)*.7;float s=smoothstep(.11,.0,length(f-o))*step(.86,k);c+=s*st*smoothstep(0.,.25,r.y)*(.35+.65*h2(i+3.))*(.8+.2*sin(t*2.+k*90.))*vec3(.85,.9,1.);}
   if(sun.z>0.){float R=.058;float disc=smoothstep(R,R*.93,sl);c=mix(c,vec3(2.3,2.15,1.8),disc*sun.z);c+=w*sun.z*(.3*exp(-max(0.,sl-R)*15.)+.15*exp(-sl*4.))*(1.-disc);}
   c+=(h2(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);}` })); m.frustumCulled = false; m.renderOrder = -100; m.u = u; return m;
}

export function makeFilm(R, low) {
  const mk = (s = 0, depth = false) => { const r = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: s, depthBuffer: depth, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); return r; };
  const main = mk(low ? 2 : 4, true); main.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType); main.texture.colorSpace = T.SRGBColorSpace; main.isXRRenderTarget = true; // keep the same colour response as the screen
  const q1 = mk(), q2 = mk(), e1 = mk(), e2 = mk(), r1 = mk(), r2 = mk(), d1 = mk(), d2 = mk(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), sc = new T.Scene(), quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; sc.add(quad);
  const mat = (u, f) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, blending: T.NoBlending, uniforms: u, vertexShader: FSQ, fragmentShader: 'varying vec2 v;\n' + f }), tx = () => ({ value: null }), LIN = 'float dist(float z){z=z*2.-1.;return 2.*.04*3200./(3200.04-z*3199.96);}';
  const bright = mat({ a: tx(), z: tx(), px: { value: new T.Vector2() }, th: { value: .74 } }, `uniform sampler2D a,z;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);float s=0.;for(int i=0;i<4;i++){vec2 o=(vec2(float(i/2),mod(float(i),2.))-.5)*2.*px;vec3 k=clamp(texture2D(a,v+o).rgb,vec3(0.),vec3(2.5));if(!(k.r+k.g+k.b>=0.))k=vec3(0.);float l=max(k.r,max(k.g,k.b));c+=k*smoothstep(th,th+.3,l);float far=step(.99999,texture2D(z,v+o).r);s+=far*smoothstep(.5,1.02,dot(k,vec3(.4,.45,.15)));}gl_FragColor=vec4(c*.25,s*.25);}`);
  const blur = mat({ a: tx(), d: { value: new T.Vector2() } }, `uniform sampler2D a;uniform vec2 d;void main(){vec4 c=texture2D(a,v)*.1964;c+=(texture2D(a,v+d*1.411)+texture2D(a,v-d*1.411))*.2969;c+=(texture2D(a,v+d*3.294)+texture2D(a,v-d*3.294))*.0945;c+=(texture2D(a,v+d*5.176)+texture2D(a,v-d*5.176))*.0104;gl_FragColor=c;}`);
  const rays = mat({ a: tx(), s: { value: new T.Vector2() }, asp: { value: 1 } }, `uniform sampler2D a;uniform vec2 s;uniform float asp;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 d=(s-v)/34.*.94,p=v+d*h(gl_FragCoord.xy);float k=0.,w=1.;for(int i=0;i<34;i++){k+=texture2D(a,p).a*w;w*=.966;p+=d;}float l=length((v-s)*vec2(asp,1.));gl_FragColor=vec4(vec3(k/25.*exp(-l*1.5)),1.);}`);
  const near = mat({ a: tx(), z: tx(), f: { value: 1.6 } }, `uniform sampler2D a,z;uniform float f;${LIN}void main(){float d=dist(texture2D(z,v).r),c=smoothstep(f,f*.35,d);vec3 k=clamp(texture2D(a,v).rgb,0.,4.);if(!(k.r+k.g+k.b>=0.))k=vec3(0.);gl_FragColor=vec4(k,1.)*(.02+c*.98);}`);
  const disc = mat({ a: tx(), d: { value: new T.Vector2() } }, `uniform sampler2D a;uniform vec2 d;void main(){vec4 c=vec4(0.);for(int i=0;i<22;i++){float r=sqrt((float(i)+.5)/22.),t=float(i)*2.39996;c+=texture2D(a,v+vec2(cos(t),sin(t))*r*d);}gl_FragColor=c/22.;}`);
  const comp = mat({ a: tx(), b: tx(), e: tx(), r: tx(), n: tx(), t: { value: 0 }, bl: { value: 1 }, ry: { value: 0 }, rc: { value: new T.Color() }, dof: { value: 1 }, vg: { value: 1 }, gr: { value: 1 }, bk: { value: 0 }, asp: { value: 1 } }, `uniform sampler2D a,b,e,r,n;uniform float t,bl,ry,dof,vg,gr,bk,asp;uniform vec3 rc;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec3 c=texture2D(a,v).rgb;vec4 q=texture2D(n,v);float k=smoothstep(.06,.62,q.a)*dof;c=mix(c,q.rgb/max(q.a,.001),k);
   vec3 g=texture2D(b,v).rgb*.5+texture2D(e,v).rgb*.85;g*=mix(vec3(1.),vec3(1.,.8,.62),gr);c+=g*bl*max(vec3(0.),1.-c*.55);c+=rc*texture2D(r,v).r*ry*max(vec3(0.),1.-c*.6);c=max(c,0.);float hm=max(c.r,max(c.g,c.b));if(hm>.72){float n=.72+.28*(1.-exp(-(hm-.72)/.28));c=mix(c*n/hm,vec3(n),smoothstep(.95,2.4,hm)*.8);}c=mix(c,c*vec3(1.03,.975,.95),gr);c=clamp(c,0.,1.);
   float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.22*gr);c=mix(c,mix(vec3(l),c,1.12),gr);c+=gr*(vec3(-.008,.002,.014)*(1.-smoothstep(0.,.4,l))+vec3(.014,.004,-.012)*smoothstep(.5,1.,l));
   vec2 p=(v-.5)*vec2(mix(1.,asp,.35),1.);c*=1.-vg*smoothstep(.32,1.02,length(p)*1.15)*.62;c+=(h(v*917.+fract(t)*61.)-.5)*.026*(1.-l*.5);c*=1.-bk;gl_FragColor=vec4(c,texture2D(a,v).a);}`);
  const draw = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(sc, cam); };
  let W = 4, H = 4; const film = { main, u: comp.uniforms, near: near.uniforms.f, th: bright.uniforms.th, sun: new T.Vector3(.5, .5, 0),
    size(w, h) { W = w; H = h; main.setSize(w, h); const s = (r, k) => r.setSize(Math.max(2, Math.round(w / k)), Math.max(2, Math.round(h / k))); [q1, q2, r1, r2].forEach(r => s(r, 4)); [e1, e2].forEach(r => s(r, 12)); [d1, d2].forEach(r => s(r, 3)); },
    render(scene, c) { const au = R.autoClear; R.setRenderTarget(main); R.clear(); R.render(scene, c); const b = bright.uniforms; b.a.value = main.texture; b.z.value = main.depthTexture; b.px.value.set(1 / W, 1 / H); draw(bright, q1);
      const g = (from, to, x, y) => { blur.uniforms.a.value = from.texture; blur.uniforms.d.value.set(x / from.width, y / from.height); draw(blur, to); };
      if (film.sun.z > .01) { rays.uniforms.a.value = q1.texture; rays.uniforms.s.value.set(film.sun.x, 1 - film.sun.y); rays.uniforms.asp.value = W / H; draw(rays, r1); g(r1, r2, 1, 0); g(r2, r1, 0, 1); }
      g(q1, q2, 1, 0); g(q2, q1, 0, 1);
      g(q1, e1, 1.2, 0); g(e1, e2, 0, 1.2);
      if (!film.lite) {
        g(e2, e1, 2.2, 0); g(e1, e2, 0, 2.2);
        g(e2, e1, 3.6, 0); g(e1, e2, 0, 3.6);
      }
      const U = comp.uniforms; if (U.dof.value > .01) { near.uniforms.a.value = main.texture; near.uniforms.z.value = main.depthTexture; draw(near, d1); const r = .021; disc.uniforms.a.value = d1.texture; disc.uniforms.d.value.set(r * H / W, r); draw(disc, d2); disc.uniforms.a.value = d2.texture; disc.uniforms.d.value.set(r * .42 * H / W, r * .42); draw(disc, d1); }
      U.a.value = main.texture; U.b.value = q1.texture; U.e.value = e2.texture; U.r.value = r1.texture; U.n.value = d1.texture; U.ry.value = film.sun.z; U.asp.value = W / H; draw(comp, null); R.autoClear = au; } };
  return film;
}

// Which ground lies in the two states. Filled once, a row at a time, so placing each light is a single lookup.
function stateMask(rings) {
  const step = .5, xs = rings.flatMap(r => r.filter((_, i) => i % 2 === 0)), zs = rings.flatMap(r => r.filter((_, i) => i % 2)), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const w = Math.ceil((x1 - x0) / step), h = Math.ceil((z1 - z0) / step), m = new Uint8Array(w * h);
  for (const ring of rings) for (let j = 0; j < h; j++) {
    const z = z0 + (j + .5) * step, cuts = [];
    for (let i = 0, n = ring.length; i < n; i += 2) { const ax = ring[i], az = ring[i + 1], bx = ring[(i + 2) % n], bz = ring[(i + 3) % n]; if ((az > z) !== (bz > z)) cuts.push(ax + (z - az) / (bz - az) * (bx - ax)); }
    cuts.sort((a, b) => a - b);
    for (let c = 0; c + 1 < cuts.length; c += 2) m.fill(1, j * w + Math.max(0, Math.round((cuts[c] - x0) / step)), j * w + Math.min(w, Math.round((cuts[c + 1] - x0) / step)));
  }
  return Object.assign((x, z) => { const i = Math.floor((x - x0) / step), j = Math.floor((z - z0) / step); return i >= 0 && j >= 0 && i < w && j < h && m[j * w + i] === 1; }, { x0, x1, z0, z1 });
}

// One light for every farmer reached, laid out as the map of Maharashtra and Gujarat. The first is Mama Robotics' own
// town. The rest come on outward from it, in villages, along roads and in the fields between. The spread inside the
// two states is even and decorative; it is not district data.
export const MAP_SCALE = 60; // world units per degree
export function makeLights() {
  const rings = [MAHARASHTRA, GUJARAT].map(r => r.map(v => v * MAP_SCALE / 1000)), inside = stateMask(rings), { x0, x1, z0, z1 } = inside;
  const N = 125000, P = new Float32Array(N * 3), K = new Float32Array(N), S = new Float32Array(N), g = new T.Group(), V = [[0, 0, 6]]; let s = 7; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, ga = () => Math.sqrt(-2 * Math.log(1 - r() * .9999)) * Math.cos(6.2832 * r());
  const anywhere = () => { let x, z; do { x = x0 + r() * (x1 - x0); z = z0 + r() * (z1 - z0); } while (!inside(x, z)); return [x, z]; };
  for (let i = 0; i < 1250; i++) V.push([...anywhere(), 1.2 + Math.pow(r(), 3) * 9]);
  const near = V.map((v, i) => { let b = 0, m = 1e9; for (let j = 0; j < V.length; j++) if (j !== i) { const q = (V[j][0] - v[0]) ** 2 + (V[j][1] - v[1]) ** 2; if (q < m && (j < i || r() < .4)) { m = q; b = j; } } return b; });
  const place = () => { const k = r(); if (k < .46) { const v = V[Math.floor(r() * V.length)]; return [v[0] + ga() * v[2], v[1] + ga() * v[2] * .8]; } if (k < .66) { const j = Math.floor(r() * V.length), a = V[j], b = V[near[j]], t = r(), w = Math.sin(t * 3.14) * ((j % 7) - 3) * .8; return [a[0] + (b[0] - a[0]) * t + w + ga() * .4, a[1] + (b[1] - a[1]) * t - w * .6 + ga() * .4]; } return anywhere(); };
  for (let i = 0; i < N; i++) { let x = 0, z = 0; if (i) do [x, z] = place(); while (!inside(x, z)); P[i * 3] = x; P[i * 3 + 1] = i ? .5 + r() * 1.6 : .22; P[i * 3 + 2] = z; K[i] = i ? Math.hypot(x, z) * (.72 + r() * .56) + 2 : 0; S[i] = r(); }
  const ix = [...K.keys()].sort((a, b) => K[a] - K[b]), O = new Float32Array(N); ix.forEach((q, n) => { O[q] = n; });
  const u = { n: { value: 1 }, t: { value: 0 }, px: { value: 1 }, a: { value: 1 }, map: { value: 0 }, dim: { value: .3 } }, geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(P, 3)); geo.setAttribute('o', new T.BufferAttribute(O, 1)); geo.setAttribute('s', new T.BufferAttribute(S, 1));
  // The reveal order is already sorted. Draw only the lights the reader can see.
  geo.setIndex(ix);
  g.showFarmers = count => {
    geo.setDrawRange(0, count);
    u.n.value = count;
  };
  const pts = new T.Points(geo, new T.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, blending: T.AdditiveBlending, uniforms: u, vertexShader: `attribute float o,s;uniform float n,t,px,map,dim;varying vec3 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float on=step(o,n-.5),fresh=on*exp(-max(0.,n-o)/(n*.1+.6))*(1.-map);float d=-m.z;gl_Position=projectionMatrix*m;float z=px*(1.15+s*s*2.1)*560./d;float k=clamp(z/1.5,.0,1.);gl_PointSize=min(max(z,1.7)*(1.+fresh*1.6),px*26.);float f=exp(-d*.0005);c=mix(vec3(1.,.56,.2),vec3(1.,.83,.56),s)*(s>.965?vec3(.72,.95,1.25):vec3(1.))*on*mix(.5,1.,k)*(.72+.28*sin(t*(1.+s*2.6)+s*80.))*(1.+fresh*2.2)*f*2.1*mix(1.,dim,map);}`, fragmentShader: 'uniform float a;varying vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*a*(smoothstep(.5,.12,d)*.55+smoothstep(.24,.0,d)*.75),0.);}' })); pts.frustumCulled = false; pts.renderOrder = 3; g.add(pts);
  const gu = { hz: { value: new T.Color() }, n: { value: 1 } }, gr = new T.Mesh(new T.CircleGeometry(3000, 96), new T.ShaderMaterial({ uniforms: gu, vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 w;uniform vec3 hz;uniform float n;${NOISE}void main(){vec2 p=w.xz;float a=.35*sin(floor(p.x/190.)*3.+floor(p.y/150.)*5.);mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 q=m*p;vec2 ce=vec2(34.,21.),i=floor(q/ce),f=fract(q/ce);float k=h2(i),dd=distance(w,cameraPosition);float ln=smoothstep(.06,.0,min(min(f.x,1.-f.x)*1.6,min(f.y,1.-f.y)))*exp(-dd*.004);vec3 c=mix(vec3(.010,.014,.026),vec3(.020,.028,.040),k*.8+vn(p*.4)*.4);c=mix(c,vec3(.032,.040,.056),ln*.55);float r=length(p);c+=vec3(1.,.55,.2)*(.17*exp(-r*r*.16)+.05*exp(-r*.4));float far=1.-exp(-dd*dd*.0000011*mix(1.,.12,smoothstep(20.,900.,cameraPosition.y)));c=mix(c,hz,far);gl_FragColor=vec4(c,1.);}` })); gr.rotation.x = -Math.PI / 2; gr.renderOrder = -5; g.add(gr); g.u = u; g.gu = gu; g.N = N;
  { // the two state borders, drawn faintly once the whole map is in view
    const p = []; for (const ring of rings) for (let i = 0, n = ring.length; i < n; i += 2) p.push(ring[i], 1, ring[i + 1], ring[(i + 2) % n], 1, ring[(i + 3) % n]);
    const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    const f = new T.LineSegments(b, new T.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, blending: T.AdditiveBlending, uniforms: u, vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float map;void main(){gl_FragColor=vec4(vec3(1.,.68,.36)*map*.6,0.);}' })); f.frustumCulled = false; f.renderOrder = 2; g.add(f); }
  { const n = 250, p = [], q = []; for (let i = 0; i < n; i++) { const [x, z] = anywhere(); p.push(x, 5 + r() * 9, z); q.push(r(), r()); } const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(p, 3)); b.setAttribute('q', new T.Float32BufferAttribute(q, 2)); const f = new T.Points(b, new T.ShaderMaterial({ transparent: true, depthWrite: false, premultipliedAlpha: true, blending: T.AdditiveBlending, uniforms: u, vertexShader: `attribute vec2 q;uniform float t,n,px;varying vec3 c;void main(){vec3 p=position;float a=q.x*6.28;p.xz+=vec2(cos(a),sin(a))*(abs(fract(t*.03*(.6+q.y)+q.y)-.5)*2.-.5)*12.;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*(900./-m.z+1.6),px*9.);c=(fract(q.y*7.)<.5?vec3(1.,.2,.14):vec3(.3,1.,.5))*(.35+1.3*pow(max(0.,sin(t*3.+q.x*40.)),6.))*smoothstep(0.,1.,log(n)/11.-length(position.xz)/760.)*exp(m.z*.0012);}`, fragmentShader: 'varying vec3 c;void main(){gl_FragColor=vec4(c*smoothstep(.5,.05,length(gl_PointCoord-.5)),0.);}' })); f.frustumCulled = false; f.renderOrder = 4; g.add(f); }
  return g;
}
