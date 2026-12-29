// Byte, the CodeVerse mascot, in 3D, made from CND's own drawings so it looks
// exactly like the art. Each drawing is raised into a relief with a depth map
// (scripts/byte-depth.py): the body bulges out, legs and claws stay slimmer,
// and a darker back gives it thickness when it turns.
// Byte sways and turns gently on its own, drag turns it, a tap makes it jump.
import * as THREE from "three";
import type { Pose } from "../components/Byte";

const art = import.meta.glob("../assets/img/byte/byte-*.webp", { eager: true, import: "default" }) as Record<string, string>;
const depth = import.meta.glob("../assets/img/byte/depth/byte-*-d.webp", { eager: true, import: "default" }) as Record<string, string>;
const FILE: Record<Pose, string> = {
  cheer: "cheer", hi: "hi", idea: "idea", laptop: "laptop", laptop2: "laptop-2",
  phone: "phone", point: "point", wave: "wave", wave2: "wave-2"
};

const VERT = /* glsl */ `
  uniform sampler2D uDepth;
  uniform float uAmp;
  varying vec2 vUv;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += texture2D(uDepth, uv).r * uAmp;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vView = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;
const FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uBack;
  varying vec2 vUv;
  varying vec3 vView;
  void main() {
    vec4 c = texture2D(uMap, vUv);
    if (c.a < 0.04) discard;
    vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
    vec3 L = normalize(vec3(-0.45, 0.65, 0.6));
    float lit = 0.93 + 0.12 * max(dot(n, L), 0.0);
    float rim = pow(1.0 - clamp(abs(n.z), 0.0, 1.0), 3.0);
    vec3 col = c.rgb * lit;
    col += rim * mix(vec3(0.36, 0.88, 0.73), vec3(1.0, 0.18, 0.77), step(0.0, n.x)) * 0.18;
    // the back: a dark purple version of the drawing
    col = mix(col, vec3(0.16, 0.08, 0.3) + c.rgb * 0.25, uBack);
    // soft edges and glows (like the light bulb's) stay soft on the front
    gl_FragColor = vec4(col, uBack > 0.5 ? step(0.5, c.a) : c.a);
  }
`;

export function startByte(box: HTMLElement, pose: Pose, onReady?: () => void): () => void {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return () => {};
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.domElement.className = "byte3d-canvas";
  box.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.25, 8.4);
  camera.lookAt(0, 0, 0);

  const key = FILE[pose];
  const mapUrl = art[`../assets/img/byte/byte-${key}.webp`];
  const depthUrl = depth[`../assets/img/byte/depth/byte-${key}-d.webp`];

  const root = new THREE.Group();     // drag and tilt
  const hop = new THREE.Group();      // bob, jump and squash
  root.add(hop);
  scene.add(root);

  // soft shadow under Byte
  const sc = document.createElement("canvas");
  sc.width = sc.height = 128;
  const sg = sc.getContext("2d")!;
  const grd = sg.createRadialGradient(64, 64, 4, 64, 64, 62);
  grd.addColorStop(0, "rgba(6,2,14,.55)"); grd.addColorStop(1, "rgba(6,2,14,0)");
  sg.fillStyle = grd; sg.fillRect(0, 0, 128, 128);
  const shadowTex = new THREE.CanvasTexture(sc);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.7), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.position.set(0, -1.62, -0.2);
  root.add(shadow);

  const disposables: { dispose: () => void }[] = [shadowTex, shadow.geometry, shadow.material as THREE.Material];
  let ready = false;
  let dead = false;

  const loader = new THREE.TextureLoader();
  Promise.all([loader.loadAsync(mapUrl), loader.loadAsync(depthUrl)]).then(([map, dep]) => {
    if (dead) { map.dispose(); dep.dispose(); return; }
    map.anisotropy = 4;
    map.premultiplyAlpha = false;
    const img = map.image as HTMLImageElement;
    const ratio = img.width / img.height;
    const H = Math.min(3.4, 3.5 / ratio);      // tall poses a bit taller, wide poses kept inside the frame
    const w = ratio * H;
    const geo = new THREE.PlaneGeometry(w, H, 240, Math.round(240 / ratio));
    const amp = 0.95;
    const mk = (back: boolean) => new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG,
      uniforms: { uMap: { value: map }, uDepth: { value: dep }, uAmp: { value: back ? -amp * 0.55 : amp }, uBack: { value: back ? 1 : 0 } },
      side: back ? THREE.BackSide : THREE.FrontSide,
      transparent: !back
    });
    const front = new THREE.Mesh(geo, mk(false));
    const backM = new THREE.Mesh(geo, mk(true));
    front.renderOrder = 1;
    hop.add(front, backM);
    shadow.position.y = -H / 2 - 0.02;
    disposables.push(map, dep, geo, front.material as THREE.Material, backM.material as THREE.Material);
    ready = true;
    frame();
    onReady?.();
    loop();
  }).catch(() => {});

  // sizing
  const size = () => {
    const w = Math.max(1, box.clientWidth), h = Math.max(1, box.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (ready) frame();
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(box);

  // pointer: drag turns Byte, a tap makes Byte jump
  let turn = 0, turnVel = 0, dragging = false, lastX = 0, moved = 0, jumpAt = -10;
  const onMove = (e: PointerEvent) => {
    if (dragging) {
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      turn += dx * 0.01;
      turnVel = dx * 0.01;
    }
    if (reduce && ready) frame();
  };
  const onDown = (e: PointerEvent) => {
    dragging = true; lastX = e.clientX; moved = 0;
    box.setPointerCapture?.(e.pointerId);
  };
  const onUp = () => {
    if (dragging && moved < 6) jumpAt = clock.getElapsedTime();
    dragging = false;
  };
  addEventListener("pointermove", onMove, { passive: true });
  box.addEventListener("pointerdown", onDown);
  addEventListener("pointerup", onUp);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") turn -= 0.4;
    else if (e.key === "ArrowRight") turn += 0.4;
    else if (e.key === " " || e.key === "Enter") { e.preventDefault(); jumpAt = clock.getElapsedTime(); }
  };
  box.addEventListener("keydown", onKey);

  // only animate while on screen
  let visible = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }, { threshold: 0 });
  io.observe(box);

  const clock = new THREE.Clock();
  let raf = 0;
  function frame() {
    const t = clock.getElapsedTime();
    if (!dragging) {
      // turns slowly from side to side on its own, and springs back to that when let go
      turnVel += (Math.sin(t * 0.7) * 0.3 - turn) * 0.05;
      turnVel *= 0.85;
      turn += turnVel;
    }
    turn = THREE.MathUtils.clamp(turn, -1.2, 1.2);
    root.rotation.y = turn;
    root.rotation.x = Math.sin(t * 0.9) * 0.06;
    const since = t - jumpAt;
    const jump = since < 0.65 ? Math.sin((since / 0.65) * Math.PI) * 0.55 : 0;
    const squash = since < 0.12 ? 1 - since * 0.9 : since < 0.8 ? 1 + Math.sin(((since - 0.12) / 0.68) * Math.PI) * 0.05 : 1;
    const breathe = 1 + Math.sin(t * 2.2) * 0.012;
    let bob = Math.sin(t * 2) * 0.05;
    let sway = Math.sin(t * 1.3) * 0.025;
    if (pose === "cheer") bob += Math.abs(Math.sin(t * 4.5)) * 0.1;
    if (pose === "wave" || pose === "wave2" || pose === "hi") sway += Math.sin(t * 6) * 0.025;
    hop.position.y = bob + jump;
    hop.rotation.z = sway;
    hop.scale.set((2 - squash) * breathe, squash * breathe, 1);
    const sh = 1 - jump * 0.6;
    shadow.scale.set(sh, sh, 1);
    renderer.render(scene, camera);
  }
  function loop() {
    cancelAnimationFrame(raf);
    if (reduce || !ready) return;
    const tick = () => {
      if (!visible || document.hidden) return;
      frame();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  const onVis = () => { if (!document.hidden) loop(); };
  document.addEventListener("visibilitychange", onVis);

  return () => {
    dead = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    removeEventListener("pointermove", onMove);
    removeEventListener("pointerup", onUp);
    box.removeEventListener("pointerdown", onDown);
    box.removeEventListener("keydown", onKey);
    document.removeEventListener("visibilitychange", onVis);
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
