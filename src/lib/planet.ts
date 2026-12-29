// Hero object: the CodeVerse logo as a 3D object, drawn with Three.js.
// A swirled purple-and-blue planet with a raised </> mark on its face, the
// blue-to-magenta ring and small sparkles from the logo.
// Drag (or use the arrow keys) to turn it.
import * as THREE from "three";
import surfaceUrl from "../assets/img/planet-surface.jpg";

// Logo colours
const C = {
  core: "#140c3e", deep: "#24157a", violet: "#4a2bb8", magenta: "#b23be0", pink: "#d65cf0",
  cyan: "#4cc3ff", sky: "#8fd0ff", ice: "#e6f4ff"
};

// Swirling bands for the planet's surface, drawn once onto a canvas.
function planetTexture(): THREE.CanvasTexture {
  const W = 2048, H = 1024;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, C.deep); bg.addColorStop(0.5, C.core); bg.addColorStop(1, C.deep);
  g.fillStyle = bg; g.fillRect(0, 0, W, H);

  let seed = 11;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const palette = [C.cyan, C.sky, C.violet, C.magenta, C.pink, C.violet, C.cyan, C.magenta];
  g.globalCompositeOperation = "lighter";
  for (let k = 0; k < 46; k++) {
    const col = palette[k % palette.length];
    const base = rnd() * H;
    const amp = 80 + rnd() * 220;
    const f = 1 + Math.floor(rnd() * 2);       // whole waves so the band wraps cleanly
    const ph = rnd() * Math.PI * 2;
    const width = 6 + rnd() * 34;
    g.beginPath();
    for (let x = 0; x <= W; x += 8) {
      const y = base + amp * Math.sin((x / W) * Math.PI * 2 * f + ph) + 40 * Math.sin((x / W) * Math.PI * 8 + ph * 2);
      x === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.strokeStyle = col;
    g.globalAlpha = 0.18 + rnd() * 0.32;
    g.lineWidth = width;
    g.shadowColor = col; g.shadowBlur = 30;
    g.stroke();
    // thin bright edge on some bands, like the logo's glossy streaks
    if (k % 3 === 0) { g.globalAlpha = 0.55; g.lineWidth = 2.5; g.strokeStyle = C.ice; g.shadowBlur = 12; g.stroke(); }
  }
  g.globalAlpha = 1; g.shadowBlur = 0; g.globalCompositeOperation = "source-over";
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

// Four-point sparkle
function sparkleTexture(): THREE.CanvasTexture {
  const S = 128, c = document.createElement("canvas");
  c.width = c.height = S;
  const g = c.getContext("2d")!;
  g.translate(S / 2, S / 2);
  g.fillStyle = "#ffffff"; g.shadowColor = C.sky; g.shadowBlur = 16;
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? 8 : 52, a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  g.closePath(); g.fill();
  return new THREE.CanvasTexture(c);
}

/** Builds the planet inside `box` and returns a function that tears it down. */
export function startPlanet(box: HTMLElement, hint: HTMLElement | null): () => void {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 10.4);

  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
  keyLight.position.set(-4, 4, 5);
  scene.add(keyLight);
  const rim = new THREE.DirectionalLight(0xd65cf0, 2.4);
  rim.position.set(5, -2, -2);
  scene.add(rim);

  // ring tilt as in the logo: rising to the right, seen slightly from above
  const system = new THREE.Group();
  system.rotation.set(0.26, 0, 0.3);
  scene.add(system);

  // planet
  const R = 1.55;
  // surface painted from the logo itself (see scripts/make-planet-texture.py);
  // the drawn swirl is used until the picture has loaded
  const planetMat = new THREE.MeshStandardMaterial({ map: planetTexture(), emissive: 0xffffff, emissiveIntensity: 0.8, roughness: 0.32, metalness: 0.1 });
  planetMat.emissiveMap = planetMat.map;
  new THREE.TextureLoader().load(surfaceUrl, (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    planetMat.map = tex; planetMat.emissiveMap = tex; planetMat.needsUpdate = true;
  });
  const planet = new THREE.Mesh(new THREE.SphereGeometry(R, 160, 112), planetMat);
  planet.rotation.z = -0.3; // undo the system tilt so the swirl faces you as in the logo
  const spinner = new THREE.Group();
  spinner.add(planet);
  system.add(spinner);

  // ring: a wide ribbon, blue on the left fading to magenta on the right
  const ringGeo = new THREE.RingGeometry(R * 1.22, R * 1.62, 160, 1);
  const pos = ringGeo.attributes.position, cols: number[] = [];
  const cA = new THREE.Color(C.cyan), cB = new THREE.Color(C.violet), cM = new THREE.Color(C.pink), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getY(i), pos.getX(i));
    const t = (1 - Math.cos(a)) / 2; // 0 on the right, 1 on the left
    t > 0.5 ? tmp.copy(cB).lerp(cA, (t - 0.5) * 2) : tmp.copy(cM).lerp(cB, t * 2);
    cols.push(tmp.r, tmp.g, tmp.b);
  }
  ringGeo.setAttribute("color", new THREE.Float32BufferAttribute(cols, 3));
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
  ring.rotation.x = Math.PI / 2;
  system.add(ring);
  // the thin outer orbit line from the logo
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(R * 1.85, 0.012, 8, 200), new THREE.MeshBasicMaterial({ color: 0xc9d6ff, transparent: true, opacity: 0.55 }));
  orbit.rotation.x = Math.PI / 2;
  system.add(orbit);

  // glow behind everything
  const gc = document.createElement("canvas");
  gc.width = gc.height = 256;
  const g2 = gc.getContext("2d")!;
  const grad = g2.createRadialGradient(128, 128, 30, 128, 128, 128);
  grad.addColorStop(0, "rgba(140,90,255,0.55)"); grad.addColorStop(0.5, "rgba(76,195,255,0.16)"); grad.addColorStop(1, "rgba(76,195,255,0)");
  g2.fillStyle = grad; g2.fillRect(0, 0, 256, 256);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.set(7.5, 7.5, 1); glow.position.z = -1.5;
  scene.add(glow);

  // the </> mark: a raised 3D piece built into the planet's surface. It is
  // bent to follow the curve of the sphere and turns with the planet.
  const GLYPH = [
    [[188, 160], [96, 256], [188, 352], [218, 322], [156, 256], [218, 190]],   // <
    [[324, 160], [416, 256], [324, 352], [294, 322], [356, 256], [294, 190]],  // >
    [[276, 128], [312, 128], [236, 384], [200, 384]]                           // /
  ];
  const k = 1.75 / 512;
  const shapes = GLYPH.map((pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2((x - 256) * k, (256 - y) * k))));
  const glyphGeo = new THREE.ExtrudeGeometry(shapes, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.022, bevelSegments: 3, curveSegments: 1 });
  glyphGeo.center();
  // wrap onto the sphere: push each point out to the surface, keeping the raised depth
  const gp = glyphGeo.attributes.position;
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), y = gp.getY(i), z = gp.getZ(i);
    const surf = Math.sqrt(Math.max(0, R * R - x * x - y * y));
    gp.setZ(i, surf - 0.06 + (z + 0.11)); // back sits just inside the surface, front stands proud
  }
  glyphGeo.computeVertexNormals();
  const glyph = new THREE.Mesh(glyphGeo, new THREE.MeshStandardMaterial({ color: 0xeaf6ff, emissive: 0x4cc3ff, emissiveIntensity: 0.4, metalness: 0.25, roughness: 0.22 }));
  glyph.rotation.z = -0.3;
  spinner.add(glyph);
  // start with the mark facing the viewer, as in the logo
  spinner.rotation.y = 0;

  // sparkles around the planet
  const sparkTex = sparkleTexture();
  const sparks = [[-2.6, 1.9, 0.22], [2.7, 2.2, 0.3], [3.0, -0.6, 0.2], [-2.9, -1.2, 0.16], [-1.2, -2.5, 0.14], [1.9, -2.4, 0.18], [0.6, 2.8, 0.12]].map(([x, y, s], i) => {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, color: i % 2 ? 0xc9b8ff : 0xbfe6ff, transparent: true, depthWrite: false }));
    m.position.set(x, y, 0.5); m.scale.set(s, s, 1); m.userData = { s, ph: i * 1.7 };
    scene.add(m);
    return m;
  });

  // 3D wireframes and fragmented digital objects, from the brand guide:
  // a faint mint wire shell around the planet and small broken pieces drifting nearby
  const shell = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(R * 1.1, 2)),
    new THREE.LineBasicMaterial({ color: 0x5ce1b9, transparent: true, opacity: 0.14, depthWrite: false })
  );
  system.add(shell);
  const fragGeos = [new THREE.OctahedronGeometry(0.2), new THREE.TetrahedronGeometry(0.22), new THREE.BoxGeometry(0.26, 0.26, 0.26), new THREE.IcosahedronGeometry(0.18)];
  const fragCols = [0xede6ff, 0xff2ec4, 0x5ce1b9, 0x7b2ff7, 0xede6ff, 0xff2ec4];
  const fragments = [[-2.9, 0.9, 0.4], [2.6, 1.5, -0.3], [3.1, -1.4, 0.6], [-2.4, -2.1, -0.2], [0.9, 2.7, 0.2], [-0.6, -2.85, 0.5]].map(([x, y, z], i) => {
    const m = new THREE.LineSegments(new THREE.EdgesGeometry(fragGeos[i % fragGeos.length]), new THREE.LineBasicMaterial({ color: fragCols[i], transparent: true, opacity: 0.85 }));
    m.position.set(x, y, z); m.userData = { y, ph: i * 1.3, sp: 0.4 + (i % 3) * 0.25 };
    scene.add(m);
    return m;
  });

  // sizing
  const resize = () => {
    const w = box.clientWidth, h = box.clientHeight || w;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(box);
  const fallback = box.querySelector<HTMLElement>(".planet-fallback");
  if (fallback) fallback.style.display = "none";
  box.prepend(renderer.domElement);
  resize();

  // drag to spin, with a little inertia
  let dragging = false, lx = 0, ly = 0, vy = 0;
  const idle = reduce ? 0 : 0.004;
  const hideHint = () => { if (hint) hint.style.opacity = "0"; };
  const down = (e: PointerEvent) => { dragging = true; lx = e.clientX; ly = e.clientY; box.setPointerCapture(e.pointerId); hideHint(); };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lx, dy = e.clientY - ly;
    lx = e.clientX; ly = e.clientY;
    vy = dx * 0.006;
    spinner.rotation.y += vy;
    system.rotation.x = Math.max(-0.4, Math.min(0.9, system.rotation.x + dy * 0.004));
  };
  const end = () => { dragging = false; };
  const key = (e: KeyboardEvent) => {
    const step = 0.15;
    if (e.key === "ArrowLeft") spinner.rotation.y -= step;
    else if (e.key === "ArrowRight") spinner.rotation.y += step;
    else if (e.key === "ArrowUp") system.rotation.x = Math.max(-0.4, system.rotation.x - step);
    else if (e.key === "ArrowDown") system.rotation.x = Math.min(0.9, system.rotation.x + step);
    else return;
    e.preventDefault(); hideHint();
    if (reduce) renderer.render(scene, camera);
  };
  box.addEventListener("pointerdown", down);
  box.addEventListener("pointermove", move);
  box.addEventListener("pointerup", end);
  box.addEventListener("pointercancel", end);
  box.addEventListener("keydown", key);

  let visible = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
  io.observe(box);

  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    const t = clock.getElapsedTime();
    if (!dragging) { vy += (idle - vy) * 0.03; spinner.rotation.y += vy; }
    if (!reduce) {
      shell.rotation.y -= 0.0018; shell.rotation.x += 0.0006;
      fragments.forEach((m) => {
        m.rotation.x += 0.006 * m.userData.sp; m.rotation.y += 0.009 * m.userData.sp;
        m.position.y = m.userData.y + Math.sin(t * m.userData.sp + m.userData.ph) * 0.12;
      });
      sparks.forEach((m) => { const k = 0.7 + 0.3 * Math.sin(t * 2 + m.userData.ph); m.scale.setScalar(m.userData.s * k); });
    }
    renderer.render(scene, camera);
  });

  return () => {
    renderer.setAnimationLoop(null);
    ro.disconnect();
    io.disconnect();
    box.removeEventListener("pointerdown", down);
    box.removeEventListener("pointermove", move);
    box.removeEventListener("pointerup", end);
    box.removeEventListener("pointercancel", end);
    box.removeEventListener("keydown", key);
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => {
        const withMap = x as THREE.Material & { map?: THREE.Texture | null };
        withMap.map?.dispose();
        x.dispose();
      });
    });
    renderer.dispose();
    renderer.domElement.remove();
    if (fallback) fallback.style.display = "";
  };
}
