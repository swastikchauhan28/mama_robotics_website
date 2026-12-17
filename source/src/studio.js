// The photo studio: two sets of softboxes, a polished black floor and a white infinity cove.
import * as T from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

// Two colour responses in one shader: filmic for the field, and a neutral one for the studio that keeps the red paint red (exposure is passed as 10 + value).
export function colourResponse() { T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `vec3 CustomToneMapping( vec3 color ) {
  if( toneMappingExposure < 10. ) return ACESFilmicToneMapping( color );
  color *= toneMappingExposure - 10.; float x = min( color.r, min( color.g, color.b ) ), o = x < .08 ? x - 6.25 * x * x : .04; color -= o; float p = max( color.r, max( color.g, color.b ) ); if( p < .76 ) return color;
  float d = .24, n = 1. - d * d / ( p + d - .76 ); color *= n / p; float g = 1. - 1. / ( .15 * ( p - n ) + 1. ); return mix( color, vec3( n ), g ); }`); }

export function studioLight(R, kind) { // reflections come from large soft panels, the way product photography is lit
  const s = new T.Scene(), dark = kind === 'dark', room = new T.Mesh(new T.BoxGeometry(20, 12, 20), new T.MeshBasicMaterial({ side: T.BackSide })); room.position.y = 5; room.material.color.setScalar(dark ? .012 : .62); s.add(room);
  const panel = (w, h, p, k, look = [0, 1, 0]) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ side: T.DoubleSide })); m.material.color.setScalar(k); m.position.set(...p); m.lookAt(...look); s.add(m); };
  if (dark) { panel(1.2, 11, [0, 8.6, 0], 5); panel(1.1, 11, [-4.4, 7.4, 0], 3.4); panel(1.1, 11, [4.4, 7.4, 0], 3.4); panel(1, 6.5, [-8.5, 3.2, -4], 15); panel(1, 6.5, [8.5, 3.2, -4], 15); panel(9, .7, [0, 4.6, 9], 2.6); panel(5, 2, [0, 5, -9], 3); }
  else { panel(7, 9, [0, 10.5, 0], 2.1); panel(3, 7, [-9, 4, 2], 2.6); panel(3, 7, [9, 4, 2], 2.6); panel(1.4, 8, [-9.2, 4, -3], .02); panel(1.4, 8, [9.2, 4, -3], .02); panel(14, .9, [0, 1.6, 9.4], .03); const f = new T.Mesh(new T.PlaneGeometry(20, 20), new T.MeshBasicMaterial()); f.material.color.setScalar(.5); f.rotation.x = -Math.PI / 2; f.position.y = -.98; s.add(f); }
  const pm = new T.PMREMGenerator(R), t = pm.fromScene(s, dark ? .012 : .02).texture; pm.dispose(); return t;
}

export function blackFloor(low) { // polished floor: a soft reflection that fades with distance
  const f = new Reflector(new T.PlaneGeometry(30, 30), { textureWidth: low ? 512 : 1024, textureHeight: low ? 512 : 1024, clipBias: .002, multisample: 0, shader: { name: 'PolishedFloor', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, k: { value: 1 } },
    vertexShader: 'uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform sampler2D tDiffuse;uniform float k;varying vec4 u;varying vec3 w;void main(){vec2 q=u.xy/u.w;vec3 c=vec3(0.);float n=0.;for(int i=0;i<16;i++){float a=float(i)*2.399,r=sqrt(float(i)/16.)*.0075;vec4 t=texture2D(tDiffuse,q+vec2(cos(a)*r,sin(a)*r*1.6));c+=min(t.rgb,vec3(4.));n+=1.;}c/=n;float d=length(w.xz);gl_FragColor=vec4(c*.2*k*smoothstep(6.5,.6,d),0.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\ngl_FragColor.a=0.;}' } });
  f.rotation.x = -Math.PI / 2; Object.assign(f.material, { transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendEquation: T.AddEquation }); return f;
}

export function contactShadow(w, d, blur, a, draw) { // what a big soft light leaves under a product on white
  const c = document.createElement('canvas'), S = 512; c.width = c.height = S; const g = c.getContext('2d'); g.filter = `blur(${blur}px)`; g.fillStyle = '#000'; draw(g, S);
  if (!('filter' in g) || g.filter === 'none') { g.clearRect(0, 0, S, S); const q = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2); q.addColorStop(0, 'rgba(0,0,0,.6)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, S, S); }
  const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false, opacity: a, fog: false, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.a = a; return m;
}
