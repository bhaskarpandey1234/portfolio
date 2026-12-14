"use client";

import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { ShaderMaterial, TextureLoader, Vector2 } from "three";
import { gsap } from "gsap";

type Props = { hero: RefObject<HTMLElement | null> };

// Coordinates measured in the square portrait, from the upper left.
const vertex = `
varying vec2 photo;
uniform vec2 turn;
uniform float breath;
void main(){
  photo = vec2(uv.x,1.-uv.y);
  vec2 face = (photo-vec2(.505,.39))/vec2(.23,.31);
  float depth = max(0.,1.-dot(face,face));
  vec2 nose = (photo-vec2(.505,.45))/vec2(.069,.092);
  depth += .22*exp(-dot(nose,nose));
  vec2 p = position.xy;
  p += vec2(.024,-.014)*turn*depth;
  p.y += breath*.012*smoothstep(.58,.82,photo.y)*(1.-smoothstep(.84,1.,photo.y));
  gl_Position = vec4(p,depth*.05,1.);
}`;

const fragment = `
varying vec2 photo;
uniform sampler2D portrait;
uniform sampler2D eyelids;
uniform vec2 gaze, turn;
uniform float blink;
void main(){
  vec2 p = photo*1254.;
  vec2 eye = p.x<630. ? vec2(526.,470.) : vec2(737.,473.);
  vec2 d = p-eye;
  float widthMask = 1.-smoothstep(30.,56.,abs(d.x));
  float iris = widthMask*(1.-smoothstep(8.,17.,abs(d.y)));
  // Slide the closed lash line down over the independently moving iris.
  float x = d.x/55.;
  float travel = (1.-blink)*max(0.,30.-21.*x*x);
  float lash = 482.-7.*x*x + (p.x<630. ? -5. : 5.)*x;
  float mask = (1.-smoothstep(56.,74.,abs(d.x))) *
               (1.-smoothstep(26.,41.,abs(d.y)));
  float cover = 1.-smoothstep(1.,5.,p.y+travel-lash);
  cover = mix(cover,1.,smoothstep(.76,1.,blink));
  vec2 lidUV = (p-vec2(440.,420.)+vec2(0.,travel))/vec2(380.,110.);
  vec3 closed = texture2D(eyelids,vec2(lidUV.x,1.-lidUV.y)).rgb;
  p -= gaze*vec2(7.,2.6)*iris;
  vec2 st = vec2(p.x,1254.-p.y)/1254.;
  vec4 c = texture2D(portrait,st);
  float rim = 1.-texture2D(portrait,st+vec2(.004*turn.x,.004)).a;
  c.rgb += rim*.22 + .045*turn.x*(photo.x-.5);
  c.rgb = mix(c.rgb,closed,mask*cover*smoothstep(0.,.15,blink));
  gl_FragColor = c;
}`;

function Face({ hero }: Props) {
  const canvas = useThree(state => state.gl.domElement);
  const [texture, lids] = useLoader(TextureLoader, ["/bhaskar.webp", "/eyelids.webp"]);
  const uniforms = useMemo(() => ({
      portrait: { value: texture }, eyelids: { value: lids }, turn: { value: new Vector2() },
      gaze: { value: new Vector2() }, blink: { value: 0 }, breath: { value: 0 },
  }), [texture, lids]);
  const motion = useRef({ target: new Vector2(), time: 0, rest: 0, blinkAt: 3, uniforms });
  const material = useMemo(() => new ShaderMaterial({
    uniforms, transparent: true, vertexShader: vertex, fragmentShader: fragment,
  }), [uniforms]);

  useEffect(() => {
    const rig = motion.current;
    rig.blinkAt = rig.time + 3 + Math.random()*4;
    const section = hero.current!;
    const frame = section.querySelector<HTMLElement>(".portrait-frame")!;
    const wrapper = frame.parentElement!;
    const fallback = () => canvas.removeAttribute("data-rendered");
    canvas.addEventListener("webglcontextlost", fallback);
    const reset = () => {
      rig.target.set(0,0);
      rig.rest = 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = frame.getBoundingClientRect();
      const link = (event.target as Element).closest("a")?.getBoundingClientRect();
      const x = link ? link.left + link.width/2 : event.clientX;
      const y = link ? link.top + link.height/2 : event.clientY;
      rig.target.set(Math.tanh((x-box.left-box.width*.505)/210),
        Math.tanh((y-box.top-box.height*.376)/190));
      rig.rest = rig.time + (link ? 2 : 1.15);
    };
    const scroll = () => {
      frame.style.scale = String(1 - .07*gsap.utils.clamp(0,1,-section.getBoundingClientRect().top/section.offsetHeight));
    };
    scroll();
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", scroll);
    rig.uniforms.gaze.value.set(0,.35);
    return () => {
      fallback();
      canvas.removeEventListener("webglcontextlost", fallback);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", scroll);
      frame.style.scale = "";
      wrapper.style.removeProperty("--hero-shift-x");
      wrapper.style.removeProperty("--hero-shift-y");
      material.dispose();
    };
  }, [hero, canvas, material]);

  useFrame(({ gl }, delta) => {
    const rig = motion.current;
    const u = rig.uniforms;
    if (!u.portrait.value.image || gl.getContext().isContextLost()) return;
    const dt = Math.min(delta,.05);
    const t = rig.time += dt;
    const idle = t > rig.rest;
    if (idle) rig.target.set(.075*Math.pow(Math.sin(t*1.3),9),0);
    u.gaze.value.lerp(rig.target,1-Math.exp(-dt*(idle ? 6 : 19)));
    const turn = u.turn.value.lerp(rig.target,1-Math.exp(-dt*4));
    const elapsed = t-rig.blinkAt;
    u.blink.value = Math.max(0, Math.min(1,elapsed/.075,(.23-elapsed)/.12));
    if (elapsed > .23) rig.blinkAt = t+3+Math.random()*4;
    u.breath.value = Math.sin(t*1.46);
    const wrapper = canvas.closest<HTMLElement>(".hero-portrait");
    wrapper?.style.setProperty("--hero-shift-x", (turn.x*6).toFixed(2)+"px");
    wrapper?.style.setProperty("--hero-shift-y", (turn.y*4).toFixed(2)+"px");
  });
  return (
    <mesh onAfterRender={(renderer) => {
      if (canvas.hasAttribute("data-rendered")) return;
      const gl = renderer.getContext();
      if (!gl.isContextLost() && gl.getError() === gl.NO_ERROR) {
        canvas.setAttribute("data-rendered", "");
      }
    }}>
      <planeGeometry args={[2,2,96,96]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export default class Portrait extends Component<Props> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render(): ReactNode {
    if (this.state.failed) return null;
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Canvas dpr={[1,2]} gl={{ alpha: true, antialias: false }} fallback={<span />}>
          <Face hero={this.props.hero} />
        </Canvas>
      </div>
    );
  }
}
