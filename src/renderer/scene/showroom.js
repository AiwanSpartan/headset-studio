// The home screen's showroom: a lit plinth under the headset, a soft spotlight beam with drifting dust,
// and an accent ring of light. Shown only while the home screen is open; fades in and out.
import * as THREE from "three";

const PLINTH_TOP = -1.345;
const PLINTH_R = 1.5;
const PLINTH_H = 0.34;

function radialTex(stops, size = 256) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) g.addColorStop(o, col);
  x.fillStyle = g;
  x.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function beamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: { uColor: { value: new THREE.Color(0xcfe4ff) }, uAmt: { value: 0 }, uTime: { value: 0 } },
    vertexShader: /* glsl */ `
      varying float vH; varying vec3 vN; varying vec3 vView;
      void main() {
        vH = uv.y;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix) * normal);
        vView = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uAmt; uniform float uTime;
      varying float vH; varying vec3 vN; varying vec3 vView;
      void main() {
        // Bright toward the floor, fading to nothing at the top; soft at the silhouette edges.
        float edge = pow(abs(dot(normalize(vN), vView)), 1.6);
        float fall = smoothstep(1.0, 0.05, vH) * smoothstep(0.0, 0.12, vH);
        float shimmer = 0.92 + 0.08 * sin(vH * 18.0 - uTime * 0.8);
        gl_FragColor = vec4(uColor * edge * fall * shimmer * 0.075 * uAmt, 1.0);
      }`,
  });
}

export function createShowroom(scene) {
  const group = new THREE.Group();
  group.visible = false;
  scene.add(group);
  const fading = []; // [material, full opacity]

  // Plinth: a low cylinder with a chamfered top edge, dark lacquer that picks up the room reflections.
  const prof = [
    [0.0, 0], [PLINTH_R - 0.06, 0], [PLINTH_R, -0.035], [PLINTH_R + 0.012, -0.08],
    [PLINTH_R + 0.03, -PLINTH_H + 0.02], [PLINTH_R + 0.05, -PLINTH_H],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const plinthMat = new THREE.MeshPhysicalMaterial({ color: 0x121419, roughness: 0.38, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.12, transparent: true });
  const plinth = new THREE.Mesh(new THREE.LatheGeometry(prof, 160), plinthMat);
  plinth.position.y = PLINTH_TOP;
  group.add(plinth);
  fading.push([plinthMat, 1]);

  // Brushed-metal top: fine concentric rings, lit by the beam.
  const brushed = (() => {
    const size = 512, c = document.createElement("canvas");
    c.width = c.height = size;
    const x = c.getContext("2d");
    x.fillStyle = "#2a2e37"; x.fillRect(0, 0, size, size);
    for (let r = 2; r < size / 2; r += 1.5) {
      const v = 34 + Math.floor(Math.random() * 22);
      x.strokeStyle = `rgba(${v + 6},${v + 10},${v + 18},0.55)`;
      x.lineWidth = 1;
      x.beginPath(); x.arc(size / 2, size / 2, r, 0, Math.PI * 2); x.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  })();
  const deckMat = new THREE.MeshStandardMaterial({ map: brushed, color: 0x9aa3b5, metalness: 0.75, roughness: 0.42, transparent: true });
  const deck = new THREE.Mesh(new THREE.CircleGeometry(PLINTH_R - 0.06, 128).rotateX(-Math.PI / 2), deckMat);
  deck.position.y = PLINTH_TOP + 0.001;
  group.add(deck);
  fading.push([deckMat, 1]);
  // A soft sheen on top so the deck glows where the beam lands.
  const topMat = new THREE.MeshBasicMaterial({
    map: radialTex([[0, "rgba(200,222,255,0.30)"], [0.55, "rgba(120,150,200,0.12)"], [0.97, "rgba(90,120,170,0.05)"], [1, "rgba(0,0,0,0)"]]),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const top = new THREE.Mesh(new THREE.CircleGeometry(PLINTH_R - 0.07, 96).rotateX(-Math.PI / 2), topMat);
  top.position.y = PLINTH_TOP + 0.003;
  group.add(top);
  fading.push([topMat, 1]);

  // Accent light ring around the top edge (blooms) and a thinner one at the foot.
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x5aa9ff, toneMapped: false, transparent: true });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(PLINTH_R + 0.004, 0.009, 8, 220), ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = PLINTH_TOP - 0.05;
  group.add(ring);
  fading.push([ringMat, 1]);
  const footMat = ringMat.clone();
  const foot = new THREE.Mesh(new THREE.TorusGeometry(PLINTH_R + 0.052, 0.004, 6, 220), footMat);
  foot.rotation.x = Math.PI / 2;
  foot.position.y = PLINTH_TOP - PLINTH_H + 0.01;
  group.add(foot);
  fading.push([footMat, 0.45]);

  // Pool of light on the floor around the plinth.
  const poolMat = new THREE.MeshBasicMaterial({
    map: radialTex([[0, "rgba(90,169,255,0.0)"], [0.5, "rgba(90,169,255,0.0)"], [0.56, "rgba(90,169,255,0.28)"], [0.72, "rgba(90,169,255,0.07)"], [1, "rgba(0,0,0,0)"]]),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(PLINTH_R * 3.6, PLINTH_R * 3.6).rotateX(-Math.PI / 2), poolMat);
  pool.position.y = PLINTH_TOP - PLINTH_H + 0.003;
  group.add(pool);
  fading.push([poolMat, 1]);

  // Spotlight beam from above.
  const beamH = 7.5;
  const beamMat = beamMaterial();
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.3, PLINTH_R * 1.04, beamH, 96, 1, true), beamMat);
  beam.position.y = PLINTH_TOP + beamH / 2;
  // CylinderGeometry uv.y runs 0 (bottom) to 1 (top) on the side, which the shader uses as height.
  group.add(beam);

  // Dust drifting up through the beam.
  const N = 220;
  const pos = new Float32Array(N * 3);
  const seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const y = Math.random();
    const rr = Math.sqrt(Math.random()) * (PLINTH_R * (1 - y) + 0.35 * y) * 0.92;
    const a = Math.random() * Math.PI * 2;
    pos.set([Math.cos(a) * rr, PLINTH_TOP + y * 4.2, Math.sin(a) * rr], i * 3);
    seed[i] = Math.random();
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 0.022, color: 0xdbe9ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    map: radialTex([[0, "rgba(255,255,255,1)"], [0.4, "rgba(255,255,255,0.5)"], [1, "rgba(255,255,255,0)"]], 32),
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  group.add(dust);

  let amt = 0, target = 0;
  const tmp = new THREE.Color();
  return {
    group,
    set(on) { target = on ? 1 : 0; if (on) group.visible = true; },
    get amount() { return amt; },
    update(dt, t, accent) {
      amt += (target - amt) * (1 - Math.pow(0.004, dt));
      if (target === 0 && amt < 0.01) { amt = 0; group.visible = false; return; }
      for (const [m, full] of fading) m.opacity = full * amt;
      tmp.copy(accent).multiplyScalar(1.6);
      ringMat.color.copy(tmp);
      footMat.color.copy(tmp);
      beamMat.uniforms.uAmt.value = amt;
      beamMat.uniforms.uTime.value = t;
      dustMat.opacity = 0.55 * amt;
      // Slow rise with a little sideways wander; wrap at the top.
      const p = dustGeo.attributes.position;
      for (let i = 0; i < N; i++) {
        let y = p.getY(i) + dt * (0.05 + seed[i] * 0.07);
        if (y > PLINTH_TOP + 4.2) y = PLINTH_TOP + 0.05;
        p.setY(i, y);
        p.setX(i, p.getX(i) + Math.sin(t * 0.5 + seed[i] * 40) * dt * 0.02);
      }
      p.needsUpdate = true;
      plinth.rotation.y = t * 0.05;
    },
  };
}
