// Procedural over-ear headset modelled on the WH-1000XM6 (no logos or trademarks): deep pebble-shaped
// housings that taper outward, flush leatherette pads, a slim padded band with fold hinges at its ends
// and thin flat sliders that drop into a swivel on top of each cup.
// Built from separate parts so each can be highlighted, picked, exploded and animated.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { grainTexture, leatherTexture, fabricTexture } from "./textures.js";

/* ------------------------------------------------------------------ geometry helpers */

const sgnPow = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p);

/** Superellipse outline point: n=2 is an ellipse, larger n gets squarer. */
export function oval(a, b, n, t) {
  return new THREE.Vector2(a * sgnPow(Math.cos(t), 2 / n), b * sgnPow(Math.sin(t), 2 / n));
}

export function ovalShape(a, b, n = 2.5, seg = 128) {
  const pts = [];
  for (let i = 0; i < seg; i++) pts.push(oval(a, b, n, (i / seg) * Math.PI * 2));
  return new THREE.Shape(pts);
}

/** Disc with interior vertices (so it can be domed), lying in XY, facing +Z. */
export function ovalDisc(a, b, n, zFn, { rings = 18, seg = 128, flipU = false } = {}) {
  const pos = [], uv = [], idx = [];
  pos.push(0, 0, zFn(0, 0)); uv.push(0.5, 0.5);
  for (let r = 1; r <= rings; r++) {
    const k = r / rings;
    for (let i = 0; i < seg; i++) {
      const p = oval(a, b, n, (i / seg) * Math.PI * 2).multiplyScalar(k);
      pos.push(p.x, p.y, zFn(p.x / a, p.y / b));
      uv.push(flipU ? 0.5 - p.x / (2 * a) : 0.5 + p.x / (2 * a), 0.5 + p.y / (2 * b));
    }
  }
  for (let i = 0; i < seg; i++) idx.push(0, 1 + i, 1 + ((i + 1) % seg));
  for (let r = 1; r < rings; r++) {
    const o0 = 1 + (r - 1) * seg, o1 = 1 + r * seg;
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      idx.push(o0 + i, o1 + i, o1 + j, o0 + i, o1 + j, o0 + j);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * Sweep a rounded-rectangle cross-section along a planar curve (in XY), with width/thickness
 * varying along the length. Frame: N = in-plane normal, B = +Z.
 */
export function sweep(curve, { steps = 160, around = 28, width, thick, n = 5, offset = () => 0 }) {
  const pos = [], uv = [], idx = [];
  const B = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= steps; i++) {
    const s = i / steps;
    const P = curve.getPoint(s);
    const T = curve.getTangent(s).normalize();
    const N = new THREE.Vector3().crossVectors(B, T).normalize();
    const w = width(s) / 2, h = thick(s) / 2, off = offset(s);
    for (let j = 0; j < around; j++) {
      const q = oval(h, w, n, (j / around) * Math.PI * 2);
      const v = P.clone().addScaledVector(N, q.x + off).addScaledVector(B, q.y);
      pos.push(v.x, v.y, v.z);
      uv.push(s * 6, j / around);
    }
  }
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < around; j++) {
      const a = i * around + j, b = i * around + ((j + 1) % around);
      const c = (i + 1) * around + j, d = (i + 1) * around + ((j + 1) % around);
      idx.push(a, b, c, b, d, c); // facing out: the other way round only the far inside of the tube is drawn
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/**
 * The two seams of a leather ear pad, where its front panel is sewn to the side and to the inner wall. They follow
 * rows of the finished sweep() geometry, so they sit on the pad whatever its outline. Tinted black: fits any finish.
 */
export function padSeams(pad, around) {
  const p = pad.geometry.attributes.position, rows = p.count / around;
  return [[0.555, 0.0034], [0.875, 0.003]].map(([turn, radius]) => {
    const j = Math.round(turn * around) % around, pts = [];
    for (let i = 0; i < rows - 1; i += 2) pts.push(new THREE.Vector3().fromBufferAttribute(p, i * around + j));
    const line = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, radius, 6, true),
      new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 1, transparent: true, opacity: 0.55 }),
    );
    line.position.copy(pad.position); line.rotation.copy(pad.rotation); line.scale.copy(pad.scale);
    return line;
  });
}

/** Closed tube following the cup outline (the cushion). */
export function ovalTube(a, b, n, radius) {
  const pts = [];
  for (let i = 0; i < 160; i++) {
    const p = oval(a, b, n, (i / 160) * Math.PI * 2);
    pts.push(new THREE.Vector3(p.x, p.y, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true, "centripetal");
  return new THREE.TubeGeometry(curve, 220, radius, 28, true);
}

/* ------------------------------------------------------------------ materials */

const GRAIN = grainTexture();
const LEATHER = leatherTexture();

function makeMaterials() {
  return {
    // Matte, finely grained black plastic (the XM6 housings are soft-touch, not glossy).
    shell: new THREE.MeshPhysicalMaterial({
      color: 0x1f1f22, roughness: 0.72, metalness: 0.0, clearcoat: 0.12, clearcoatRoughness: 0.7,
      bumpMap: GRAIN, bumpScale: 0.25, sheen: 0.2, sheenColor: new THREE.Color(0x707684), sheenRoughness: 0.7,
    }),
    seam: new THREE.MeshPhysicalMaterial({ color: 0x0a0a0b, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.3 }),
    cushion: new THREE.MeshPhysicalMaterial({
      color: 0x151518, roughness: 0.6, bumpMap: LEATHER, bumpScale: 0.7,
      sheen: 0.6, sheenColor: new THREE.Color(0x60646f), sheenRoughness: 0.4, clearcoat: 0.1, clearcoatRoughness: 0.5,
    }),
    band: new THREE.MeshPhysicalMaterial({
      color: 0x1a1a1d, roughness: 0.8, bumpMap: LEATHER, bumpScale: 0.35,
      sheen: 0.22, sheenColor: new THREE.Color(0x5c606b), sheenRoughness: 0.75, clearcoat: 0.0,
    }),
    metal: new THREE.MeshPhysicalMaterial({ color: 0x34363b, roughness: 0.38, metalness: 0.8, clearcoat: 0.25 }),
    hinge: new THREE.MeshPhysicalMaterial({ color: 0x2b2c30, roughness: 0.3, metalness: 0.9 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.9 }),
    driver: new THREE.MeshPhysicalMaterial({ color: 0x9aa0ab, roughness: 0.35, metalness: 0.6, clearcoat: 0.6, iridescence: 0.25 }),
    magnet: new THREE.MeshStandardMaterial({ color: 0x55585f, roughness: 0.3, metalness: 1 }),
  };
}

/* ------------------------------------------------------------------ touch panel shader */

export function touchPanelMaterial(grid = [22, 28]) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0x5aa9ff) },
      uHover: { value: new THREE.Vector2(-9, -9) },
      uHoverAmt: { value: 0 },
      uRipple: { value: new THREE.Vector3(0.5, 0.5, -10) },
      uSwipe: { value: new THREE.Vector4(0, 0, 0, -10) },
      uEnabled: { value: 1 },
      uGrid: { value: new THREE.Vector2(grid[0], grid[1]) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uHoverAmt, uEnabled;
      uniform vec3 uColor, uRipple;
      uniform vec2 uHover, uGrid;
      uniform vec4 uSwipe;
      varying vec2 vUv;
      void main() {
        vec2 g = vUv * uGrid;
        vec2 cell = fract(g) - 0.5;
        float dotMask = smoothstep(0.18, 0.08, length(cell));
        vec2 c = (floor(g) + 0.5) / uGrid;
        float edge = smoothstep(0.5, 0.36, length((vUv - 0.5) * vec2(1.0, 0.95)));

        float hover = uHoverAmt * smoothstep(0.22, 0.0, distance(c, uHover));
        float age = uTime - uRipple.z;
        float ring = age > 0.0 && age < 1.2 ? smoothstep(0.05, 0.0, abs(distance(c, uRipple.xy) - age * 0.55)) * (1.0 - age / 1.2) : 0.0;
        // Swipe: a glowing head travelling along direction uSwipe.xy, started at time uSwipe.w.
        float sAge = uTime - uSwipe.w;
        float swipe = 0.0;
        if (sAge > 0.0 && sAge < 0.9) {
          float prog = sAge / 0.9;
          vec2 p = vec2(0.5) + uSwipe.xy * (prog - 0.5) * 0.75;
          vec2 q = c - p;
          float along = dot(q, uSwipe.xy);
          float across = length(q - uSwipe.xy * along);
          float trail = smoothstep(0.08, 0.0, across) * smoothstep(-0.3, 0.0, along) * smoothstep(0.05, 0.0, along);
          swipe = trail * (1.0 - prog);
        }
        float idle = 0.05 + 0.03 * sin(uTime * 1.6 + c.y * 9.0);
        float a = dotMask * edge * (idle * uEnabled + hover * 1.4 + ring * 1.8 + swipe * 2.0);
        gl_FragColor = vec4(uColor * a, a);
      }
    `,
  });
}

/* ------------------------------------------------------------------ cup */

// Housing outline (superellipse) and depths. Local +Z points away from the head.
const CUP = { a: 0.33, b: 0.45, n: 2.25, depth: 0.2, bevel: 0.075, bevelSize: 0.055, taper: 0.075 };
const EDGE_A = CUP.a + CUP.bevelSize, EDGE_B = CUP.b + CUP.bevelSize; // outer silhouette
const SHELL_Z = CUP.bevel;                     // shell back sits at z = 0
const OUTER_Z = CUP.depth + 2 * CUP.bevel;     // outer face, before the dome
const PAD = { depth: 0.15, width: 0.15 };      // leatherette pad: thickness (z) and ring width
const taperAt = (z) => 1 - CUP.taper * Math.max(0, Math.min(1, z / OUTER_Z)) ** 1.6;

/** Closed planar loop usable by sweep(). */
function loop(a, b, n) {
  const pts = [];
  for (let i = 0; i < 200; i++) { const p = oval(a, b, n, (i / 200) * Math.PI * 2); pts.push(new THREE.Vector3(p.x, p.y, 0)); }
  const c = new THREE.CatmullRomCurve3(pts, true, "centripetal");
  return { getPoint: (s) => c.getPoint(s % 1), getTangent: (s) => c.getTangent(s % 1) };
}

function buildCup(side, M, partMats) {
  const dir = side === "R" ? 1 : -1;
  const g = new THREE.Group();
  g.name = "cup" + side;
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };
  const shellPart = side === "R" ? "touch" : "controls";

  // Housing: extruded superellipse, tapered toward the outer face and gently domed.
  const shellGeo = new THREE.ExtrudeGeometry(ovalShape(CUP.a, CUP.b, CUP.n), {
    depth: CUP.depth, bevelEnabled: true, bevelThickness: CUP.bevel, bevelSize: CUP.bevelSize, bevelSegments: 14, curveSegments: 16,
  });
  shellGeo.translate(0, 0, SHELL_Z);
  const p = shellGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i);
    const k = taperAt(z);
    const x = p.getX(i) * k, y = p.getY(i) * k;
    let nz = z;
    if (z > OUTER_Z * 0.6) {
      const r2 = (x / (EDGE_A * k)) ** 2 + (y / (EDGE_B * k)) ** 2;
      nz = z + 0.022 * Math.max(0, 1 - r2) * ((z - OUTER_Z * 0.6) / (OUTER_Z * 0.4));
    }
    p.setXYZ(i, x, y, nz);
  }
  shellGeo.computeVertexNormals();
  const shell = reg(new THREE.Mesh(shellGeo, M.shell.clone()), shellPart);
  shell.name = "shell";
  const shellGroup = new THREE.Group();
  shellGroup.add(shell);
  g.add(shellGroup);

  const faceK = taperAt(OUTER_Z);
  const faceZ = (x, y) => OUTER_Z + 0.022 * Math.max(0, 1 - x * x - y * y);

  // Right cup: the whole outer face is the touch sensor.
  let touch = null;
  if (side === "R") {
    touch = new THREE.Mesh(
      ovalDisc((CUP.a - 0.01) * faceK, (CUP.b - 0.01) * faceK, CUP.n, (x, y) => faceZ(x * 0.97, y * 0.97) + 0.004, { rings: 20 }),
      touchPanelMaterial(),
    );
    touch.userData.part = "touch";
    touch.userData.side = 1;
    touch.renderOrder = 2;
    shellGroup.add(touch);
  }

  // Microphone openings: small pill slots near the top and bottom of the outer face, plus edge ports.
  const micMat = new THREE.MeshStandardMaterial({ color: 0x020202, roughness: 1, emissive: new THREE.Color(0x000000) });
  const mics = [];
  const slotGeo = new RoundedBoxGeometry(0.07, 0.016, 0.012, 2, 0.007);
  for (const [t, rot] of [[1.35, 0.25], [-1.75, -0.2]]) {
    const q = oval(CUP.a * 0.86 * faceK, CUP.b * 0.88 * faceK, CUP.n, t);
    const m = reg(new THREE.Mesh(slotGeo, micMat), "mics");
    m.position.set(q.x, q.y, faceZ(q.x / (CUP.a * faceK), q.y / (CUP.b * faceK)) - 0.002);
    m.rotation.z = rot;
    shellGroup.add(m); mics.push(m);
  }
  const portGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.012, 14);
  for (const t of [0.55, 2.6, -0.6]) {
    const zz = OUTER_Z * 0.55;
    const k = taperAt(zz);
    const q = oval(EDGE_A * k, EDGE_B * k, CUP.n, t);
    const m = reg(new THREE.Mesh(portGeo, micMat), "mics");
    m.position.set(q.x, q.y, zz);
    m.lookAt(q.x * 4, q.y * 4, zz);
    m.rotateX(Math.PI / 2);
    shellGroup.add(m); mics.push(m);
  }

  // Left cup: power and NC/AMB buttons, status LED and USB-C on the lower rear edge.
  let led = null;
  if (side === "L") {
    const zz = OUTER_Z * 0.5, k = taperAt(zz);
    const placeOnEdge = (mesh, t) => {
      const q = oval(EDGE_A * k, EDGE_B * k, CUP.n, t);
      const nrm = new THREE.Vector2(Math.cos(t) / (CUP.a ** 0.6), Math.sin(t) / (CUP.b ** 0.6)).normalize();
      mesh.position.set(q.x + nrm.x * 0.004, q.y + nrm.y * 0.004, zz);
      mesh.rotation.z = Math.atan2(nrm.y, nrm.x);
      shellGroup.add(mesh);
      return mesh;
    };
    const btnMat = M.shell.clone();
    btnMat.color.set(0x26262a);
    const power = placeOnEdge(reg(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 32).rotateZ(Math.PI / 2), btnMat), "controls"), -2.6);
    const nc = placeOnEdge(reg(new THREE.Mesh(new RoundedBoxGeometry(0.02, 0.085, 0.05, 3, 0.01), btnMat), "controls"), -2.22);
    const nub = new THREE.Mesh(new THREE.SphereGeometry(0.006, 10, 8), btnMat);
    nub.position.set(0.011, 0, 0);
    nc.add(nub);
    void power;
    led = placeOnEdge(new THREE.Mesh(new THREE.SphereGeometry(0.008, 16, 12), new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false })), -2.85);
    led.userData.part = "controls";
    const usb = placeOnEdge(new THREE.Mesh(new RoundedBoxGeometry(0.018, 0.075, 0.026, 2, 0.008), M.dark), -1.62);
    usb.userData.part = "controls";
  }

  // Thin dark seam where the housing meets the pad holder.
  const seamShape = ovalShape(EDGE_A + 0.003, EDGE_B + 0.003, CUP.n);
  seamShape.holes.push(ovalShape(CUP.a - 0.06, CUP.b - 0.06, CUP.n));
  const seam = reg(new THREE.Mesh(new THREE.ExtrudeGeometry(seamShape, { depth: 0.014, bevelEnabled: false, curveSegments: 24 }), M.seam.clone()), shellPart);
  seam.position.z = -0.006;
  const seamGroup = new THREE.Group();
  seamGroup.add(seam);
  g.add(seamGroup);

  // Driver unit (only visible in the exploded view).
  const driverGroup = new THREE.Group();
  const coneProfile = [];
  for (let i = 0; i <= 24; i++) {
    const r = 0.03 + (i / 24) * 0.2;
    coneProfile.push(new THREE.Vector2(r, -0.045 * Math.pow(1 - i / 24, 1.6) + 0.012 * Math.sin((i / 24) * Math.PI * 3) * (i / 24)));
  }
  const cone = reg(new THREE.Mesh(new THREE.LatheGeometry(coneProfile, 64).rotateX(Math.PI / 2), M.driver.clone()), "driver");
  const dome = reg(new THREE.Mesh(new THREE.SphereGeometry(0.035, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(-Math.PI / 2), M.hinge.clone()), "driver");
  dome.position.z = -0.035;
  const rim = reg(new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.012, 12, 80), M.metal.clone()), "driver");
  const magnet = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 40).rotateX(Math.PI / 2), M.magnet.clone()), "driver");
  magnet.position.z = 0.03;
  driverGroup.add(cone, dome, rim, magnet);
  driverGroup.position.z = 0.06;
  driverGroup.rotation.y = Math.PI; // faces the ear
  g.add(driverGroup);

  // Ear pad: a soft rounded ring swept along the housing outline, flush with its edge.
  const padGeo = sweep(loop(EDGE_A - PAD.width / 2 + 0.006, EDGE_B - PAD.width / 2 + 0.006, CUP.n), {
    steps: 220, around: 30, width: () => PAD.depth, thick: () => PAD.width, n: 2.7,
  });
  const pad = reg(new THREE.Mesh(padGeo, M.cushion.clone()), "cushion");
  // Pillowy: push the ear-side face outward a little more in the middle of each side.
  const pp = padGeo.attributes.position;
  for (let i = 0; i < pp.count; i++) { const z = pp.getZ(i); if (z < -PAD.depth * 0.25) pp.setZ(i, z - 0.012); }
  padGeo.computeVertexNormals();
  const cushionGroup = new THREE.Group();
  cushionGroup.add(pad); for (const m of padSeams(pad, 30)) cushionGroup.add(reg(m, "cushion"));
  cushionGroup.position.z = -PAD.depth / 2 - 0.004;
  g.add(cushionGroup);

  // Fabric over the driver, recessed inside the pad.
  const fabric = new THREE.Mesh(
    ovalDisc(EDGE_A - PAD.width + 0.01, EDGE_B - PAD.width + 0.01, CUP.n, () => 0, { rings: 4 }),
    new THREE.MeshStandardMaterial({ map: fabricTexture(side), roughness: 1, side: THREE.DoubleSide }),
  );
  fabric.rotation.y = Math.PI;
  fabric.userData.part = "cushion";
  const fabricGroup = new THREE.Group();
  fabricGroup.add(fabric);
  fabricGroup.position.z = -0.03;
  g.add(fabricGroup);

  // Swivel point on top of the housing: a short stem into the cup.
  const stemZ = OUTER_Z * 0.45;
  const topY = EDGE_B * taperAt(stemZ);
  const swivel = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.04, 0.07, 28), M.hinge.clone()), "headband");
  swivel.position.set(0, topY + 0.02, stemZ);
  g.add(swivel);

  // Point the cup's local +Z outward along world X; the swivel stem lines up with the slider.
  g.rotation.y = dir * Math.PI / 2;
  g.position.set(-dir * stemZ, -topY - 0.055, 0);

  return {
    group: g, shellGroup, seamGroup, driverGroup, cushionGroup, fabricGroup, touch, led, mics, micMat,
    outerZ: OUTER_Z + 0.022, edgeB: EDGE_B,
    explode(e) {
      shellGroup.position.z = 0.36 * e;
      seamGroup.position.z = 0.18 * e;
      driverGroup.position.z = 0.06 + 0.04 * e;
      fabricGroup.position.z = -0.03 - 0.16 * e;
      cushionGroup.position.z = -PAD.depth / 2 - 0.004 - 0.32 * e;
    },
  };
}

/* ------------------------------------------------------------------ assembly */

export function createHeadphones() {
  const M = makeMaterials();
  const partMats = {};
  const root = new THREE.Group();
  root.name = "headphones";
  const reg = (mesh, part) => {
    mesh.userData.part = part;
    mesh.castShadow = true;
    (partMats[part] ||= new Set()).add(mesh.material);
    return mesh;
  };

  // Headband: a slim leather-wrapped arch, widest over the crown, with a padded underside.
  const RX = 0.9, RY = 0.92, CY = 0.36;
  const curve = (a0, a1) => {
    const e = new THREE.EllipseCurve(0, CY, RX, RY, a0, a1, true);
    return {
      getPoint: (s) => { const v = e.getPoint(s); return new THREE.Vector3(v.x, v.y, 0); },
      getTangent: (s) => { const v = e.getTangent(s); return new THREE.Vector3(v.x, v.y, 0); },
    };
  };
  const crown = (s) => Math.pow(Math.sin(s * Math.PI), 0.8);
  const bandGeo = sweep(curve(Math.PI, 0), {
    width: (s) => 0.1 + 0.13 * crown(s), thick: (s) => 0.05 + 0.012 * crown(s), n: 4.5, steps: 180,
  });
  const band = reg(new THREE.Mesh(bandGeo, M.band.clone()), "headband");
  // Stitch line along the top of the band.
  const stitch = new THREE.Mesh(
    sweep(curve(Math.PI * 0.93, Math.PI * 0.07), { width: () => 0.006, thick: () => 0.006, offset: () => 0.03, n: 2, around: 8 }),
    M.seam,
  );
  stitch.userData.part = "headband";
  const padGeo = sweep(curve(Math.PI * 0.8, Math.PI * 0.2), {
    width: (s) => 0.06 + 0.14 * Math.pow(Math.sin(s * Math.PI), 0.4),
    thick: (s) => 0.02 + 0.05 * Math.pow(Math.sin(s * Math.PI), 0.55),
    offset: () => -0.042, n: 3, steps: 140,
  });
  const pad = reg(new THREE.Mesh(padGeo, M.cushion.clone()), "headband");
  const headband = new THREE.Group();
  headband.name = "headband";
  const padGroup = new THREE.Group();
  padGroup.add(pad);
  headband.add(band, stitch, padGroup);
  root.add(headband);

  const sides = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const sideGroup = new THREE.Group();
    sideGroup.position.x = dir * RX;

    // Fold hinge where the band ends: a rounded block with a visible pin.
    const knuckle = reg(new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.12, 0.1, 4, 0.025), M.hinge.clone()), "headband");
    knuckle.position.y = CY - 0.05;
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.104, 20).rotateX(Math.PI / 2), M.metal);
    pin.position.y = CY - 0.02;
    sideGroup.add(knuckle, pin);

    // Extending slider: a thin flat band.
    const slider = reg(new THREE.Mesh(new RoundedBoxGeometry(0.016, 0.34, 0.07, 3, 0.007), M.metal.clone()), "headband");
    slider.position.y = CY - 0.27;
    sideGroup.add(slider);

    // Swivel mount: the cup hangs from the bottom of the slider and turns around it.
    const mount = new THREE.Group();
    mount.position.y = CY - 0.44;
    const cup = buildCup(side, M, partMats);
    mount.add(cup.group);
    sideGroup.add(mount);
    root.add(sideGroup);
    sides[side] = { ...cup, sideGroup, mount, slider, knuckle };
  }

  root.position.y = 0.05;

  /* ---------------- behaviour ---------------- */
  const tmpColor = new THREE.Color();
  const hl = {};
  let explode = 0, explodeTarget = 0;
  let swivel = 0, swivelTarget = 0;
  let extend = 0, extendTarget = 0;
  let ledMode = "off", ledColor = new THREE.Color(0x3a8cff);
  let micGlow = 0, micTarget = 0;
  let thump = 0;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  const api = {
    root,
    sides,
    parts: partMats,
    touchPanel: sides.R.touch,
    touchPanels: [sides.R.touch],
    gestureMode: "swipe",
    pickables: [],
    accent: new THREE.Color(0x5aa9ff),
    hover: null,
    anchors: {
      touch: () => sides.R.shellGroup.localToWorld(V(0, 0.1, sides.R.outerZ)),
      controls: () => sides.L.shellGroup.localToWorld(V(-0.26, -0.36, OUTER_Z * 0.5)),
      mics: () => sides.R.shellGroup.localToWorld(V(0.06, 0.36, sides.R.outerZ - 0.02)),
      cushion: () => sides.L.cushionGroup.localToWorld(V(0, EDGE_B - 0.05, -0.05)),
      headband: () => V(0, CY + RY + 0.03, 0).applyMatrix4(root.matrixWorld),
      driver: () => sides.R.driverGroup.localToWorld(V(0, 0.12, 0)),
    },
    setExplode(on) { explodeTarget = on ? 1 : 0; },
    toggleSwivel() { swivelTarget = swivelTarget ? 0 : 1; },
    setExtend(v) { extendTarget = v; },
    setLed(mode, color) { ledMode = mode; if (color) ledColor.set(color); },
    setMicGlow(on) { micTarget = on ? 1 : 0; },
    thump(v = 1) { thump = Math.max(thump, v); },
    ripple(uv, time) { if (api.touchPanel) api.touchPanel.material.uniforms.uRipple.value.set(uv.x, uv.y, time); },
    /** dx, dy: swipe direction in panel UV space (e.g. 0,1 = up). */
    swipe(dx, dy, time) { if (api.touchPanel) api.touchPanel.material.uniforms.uSwipe.value.set(dx, dy, 0, time); },
    get exploded() { return explode; },

    update(dt, t, s) {
      const k = 1 - Math.pow(0.0015, dt);
      explode += (explodeTarget - explode) * k * 0.9;
      swivel += (swivelTarget - swivel) * k * 0.8;
      extend += (extendTarget - extend) * k;
      const e = easeInOut(explode);

      headband.position.y = 0.32 * e;
      padGroup.position.y = -0.1 * e;
      for (const side of ["L", "R"]) {
        const sd = sides[side];
        const dir = side === "R" ? 1 : -1;
        sd.sideGroup.position.x = dir * (RX + 0.34 * e);
        sd.mount.position.y = CY - 0.44 - 0.06 * extend - 0.08 * e;
        sd.slider.position.y = CY - 0.27 - 0.03 * extend - 0.04 * e;
        sd.mount.rotation.y = -dir * swivel * Math.PI / 2 + dir * 0.12 * e;
        sd.explode(e);
        sd.group.scale.setScalar(1 + thump * 0.012);
      }
      thump *= Math.pow(0.02, dt);

      for (const [part, mats] of Object.entries(partMats)) {
        const target = api.hover === part ? 1 : 0;
        hl[part] = (hl[part] || 0) + (target - (hl[part] || 0)) * k;
        tmpColor.copy(api.accent).multiplyScalar(0.11 * hl[part]);
        for (const m of mats) if (m.emissive) m.emissive.copy(tmpColor);
      }

      if (api.touchPanel) {
        const u = api.touchPanel.material.uniforms;
        u.uTime.value = t;
        u.uColor.value.copy(api.accent);
        u.uHoverAmt.value += ((api.hover === "touch" ? 1 : 0) - u.uHoverAmt.value) * k;
        u.uEnabled.value += ((s.touchPanel ? 1 : 0.15) - u.uEnabled.value) * k;
      }

      micGlow += (micTarget - micGlow) * k;
      const mg = micGlow * (0.55 + 0.45 * Math.sin(t * 5));
      for (const side of ["L", "R"]) sides[side].micMat.emissive.copy(api.accent).multiplyScalar(mg * 1.6);

      const led = sides.L.led;
      let on = 0;
      if (ledMode === "connected") { const c = t % 4; on = (c < 0.12 || (c > 0.3 && c < 0.42)) ? 1 : 0; }
      else if (ledMode === "pairing") on = Math.sin(t * 14) > 0 ? 1 : 0;
      else if (ledMode === "charging") on = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2));
      else if (ledMode === "idle") on = 0.25;
      led.material.color.copy(ledColor).multiplyScalar(on * 4);
    },
  };

  root.traverse((o) => { if (o.isMesh && o.userData.part) api.pickables.push(o); });
  return api;
}

const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
