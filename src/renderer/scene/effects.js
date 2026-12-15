// Scene effects that visualise headset state:
//  - noise field shells around the cups and "incoming sound" rings (blocked by NC, let in by Ambient)
//  - EQ spectrum ring on the floor, driven by the equalizer curve
//  - dust motes, DSEE sparkles, and multipoint device orbs linked to the headband
import * as THREE from "three";
import { dotTexture } from "./textures.js";

const DOT = dotTexture();
const WHITE = new THREE.Color(0xffffff);
const UP = new THREE.Vector3(0, 0.7, 0);
const DEFAULT_SHIELD = [0.34, 0.7, 0.58];

/* ------------------------------------------------------------------ noise field */

function shieldMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 }, uIntensity: { value: 0 }, uDir: { value: -1 }, uHit: { value: 0 },
      uColor: { value: new THREE.Color(0x5aa9ff) }, uVoice: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vN; varying vec3 vView; varying vec3 vPos;
      void main() {
        vPos = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalMatrix * normal;
        vView = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uIntensity, uDir, uHit, uVoice;
      uniform vec3 uColor;
      varying vec3 vN; varying vec3 vView; varying vec3 vPos;
      void main() {
        float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 2.2);
        float r = length(vPos.yz);
        float bands = smoothstep(0.55, 1.0, 0.5 + 0.5 * sin(r * 22.0 + uDir * uTime * 3.2));
        float hexes = smoothstep(0.92, 1.0, abs(sin(vPos.y * 26.0) * sin(vPos.z * 26.0 + vPos.y * 13.0)));
        float voice = uVoice * smoothstep(0.85, 1.0, 0.5 + 0.5 * sin(vPos.y * 40.0 - uTime * 6.0)) * (1.0 - smoothstep(0.2, 0.6, abs(vPos.z)));
        float a = (fres * 0.55 + bands * fres * 0.9 + hexes * fres * 0.35 + uHit * fres * 1.2 + voice * 0.6) * uIntensity;
        vec3 col = mix(uColor, vec3(1.0), uHit * 0.35);
        gl_FragColor = vec4(col * a, a);
      }
    `,
  });
}

function ringMaterial() {
  return new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
}

/* ------------------------------------------------------------------ effects */

export function createEffects(scene, hpArg) {
  const H = typeof hpArg === "function" ? hpArg : () => hpArg;
  const group = new THREE.Group();
  scene.add(group);
  const tmp = new THREE.Vector3();
  const color = new THREE.Color();

  // --- shields and incoming rings per cup
  const cups = {};
  for (const side of ["L", "R"]) {
    const dir = side === "R" ? 1 : -1;
    const shield = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), shieldMaterial());
    shield.scale.set(0.34, 0.7, 0.58);
    shield.renderOrder = 3;
    group.add(shield);
    const rings = [];
    const ringGeo = new THREE.TorusGeometry(1, 0.0045, 8, 120).rotateY(Math.PI / 2);
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(ringGeo, ringMaterial());
      m.renderOrder = 4;
      m.userData.phase = i / 6;
      group.add(m);
      rings.push(m);
    }
    cups[side] = { dir, shield, rings, hit: 0 };
  }

  // --- EQ spectrum ring on the floor
  const BARS = 112;
  const FLOOR_Y = -1.32;
  const barGeo = new THREE.BoxGeometry(0.028, 1, 0.028).translate(0, 0.5, 0);
  const barMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, opacity: 0.9 });
  const bars = new THREE.InstancedMesh(barGeo, barMat, BARS);
  bars.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  for (let i = 0; i < BARS; i++) bars.setColorAt(i, new THREE.Color(1, 1, 1));
  group.add(bars);
  const barHeights = new Float32Array(BARS);
  const dummy = new THREE.Object3D();

  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(1.92, 1.935, 160).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x5aa9ff, transparent: true, opacity: 0.35, toneMapped: false, depthWrite: false }),
  );
  floorRing.position.y = FLOOR_Y + 0.002;
  group.add(floorRing);
  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(1.3, 1.305, 160).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, depthWrite: false }),
  );
  innerRing.position.y = FLOOR_Y + 0.002;
  group.add(innerRing);

  // --- dust motes
  const DUST = 420;
  const dustPos = new Float32Array(DUST * 3);
  const dustVel = new Float32Array(DUST);
  for (let i = 0; i < DUST; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 9;
    dustPos[i * 3 + 1] = Math.random() * 5 - 2;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 0.5;
    dustVel[i] = 0.02 + Math.random() * 0.06;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    map: DOT, size: 0.035, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, color: 0x9fb6d8,
  }));
  group.add(dust);

  // --- DSEE sparkles
  const SPARK = 90;
  const sparkPos = new Float32Array(SPARK * 3);
  const sparkLife = new Float32Array(SPARK);
  const sparkSeed = new Float32Array(SPARK * 3);
  for (let i = 0; i < SPARK; i++) { sparkLife[i] = Math.random(); sparkSeed[i * 3] = Math.random(); sparkSeed[i * 3 + 1] = Math.random(); sparkSeed[i * 3 + 2] = Math.random() < 0.5 ? -1 : 1; }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({ map: DOT, size: 0.035, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffe2a8 });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  group.add(sparks);

  // --- multipoint orbs with dashed links to the headband
  const orbs = [];
  for (let i = 0; i < 2; i++) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.03, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true }));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOT, color: 0x5aa9ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.scale.setScalar(0.22);
    orb.add(halo);
    const pts = new Float32Array(33 * 3);
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    const line = new THREE.Line(lg, new THREE.LineDashedMaterial({ color: 0x5aa9ff, dashSize: 0.05, gapSize: 0.05, transparent: true, opacity: 0.5 }));
    group.add(orb, line);
    orbs.push({ orb, halo, line, vis: i === 0 ? 1 : 0 });
  }
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3());

  /* ---------------- update ---------------- */
  let fieldAmt = 0, ambientAmt = 0, offAmt = 0, voiceAmt = 0, dseeAmt = 0;
  const eqSamples = new Float32Array(BARS);
  const top = new THREE.Vector3();

  function eqGain(u, s) {
    // u: 0 = lowest band, 1 = highest. Smoothly interpolate the band values.
    const b = s.eqBands && s.eqBands.length ? s.eqBands : [0];
    const x = u * (b.length - 1);
    const i = Math.floor(x), f = x - i;
    const a = b[Math.max(0, Math.min(b.length - 1, i))], c = b[Math.max(0, Math.min(b.length - 1, i + 1))];
    const sm = f * f * (3 - 2 * f);
    const bass = (s.eqBass || 0) * Math.max(0, 1 - u * 4);
    return a + (c - a) * sm + bass * 0.6;
  }

  return {
    group,
    update(dt, t, s, accent, live) {
      const k = 1 - Math.pow(0.003, dt);
      const mode = s.noiseMode;
      fieldAmt += ((mode === "anc" || mode === "wind" ? 1 : 0) - fieldAmt) * k;
      ambientAmt += ((mode === "ambient" ? 0.35 + (s.ambientLevel / 20) * 0.65 : 0) - ambientAmt) * k;
      offAmt += ((mode === "off" ? 1 : 0) - offAmt) * k;
      voiceAmt += ((mode === "ambient" && s.focusVoice ? 1 : 0) - voiceAmt) * k;

      for (const side of ["L", "R"]) {
        const c = cups[side];
        const sd = H().sides[side];
        // Models can supply a fitted frame for the field (centre, tilt and size of the real cup).
        const anchor = sd.shieldAnchor || sd.group;
        anchor.getWorldPosition(tmp);
        const cx = tmp.x + (sd.shieldAnchor ? 0 : c.dir * 0.02), cy = tmp.y, cz = tmp.z;
        c.shield.position.set(cx, cy, cz);
        const sc = sd.shieldSize || H().shieldScale || DEFAULT_SHIELD;
        c.shield.scale.set(sc[0], sc[1], sc[2]);
        const ringK = H().ringScale || 1;
        if (sd.shieldAnchor) sd.shieldAnchor.getWorldQuaternion(c.shield.quaternion);
        else c.shield.rotation.set(0, sd.mount.rotation.y, 0);
        const u = c.shield.material.uniforms;
        u.uTime.value = t;
        u.uDir.value = mode === "ambient" ? 1 : -1;
        u.uIntensity.value = fieldAmt * 0.62 + ambientAmt * 0.38;
        u.uVoice.value = voiceAmt;
        u.uColor.value.copy(accent);
        c.hit *= Math.pow(0.05, dt);
        u.uHit.value = c.hit;

        for (const r of c.rings) {
          r.userData.phase = (r.userData.phase + dt * 0.22) % 1;
          const p = r.userData.phase;
          const dist = 1.45 * (1 - p) + 0.12;
          r.position.set(cx + c.dir * dist, cy, cz);
          r.scale.setScalar((0.34 + (1 - p) * 0.42) * ringK);
          let a = Math.min(1, p * 4) * 0.55;
          if (fieldAmt > 0.01) {
            // Blocked at the shield: fade quickly once it reaches the field.
            const block = p > 0.78 ? Math.max(0, 1 - (p - 0.78) * 14) : 1;
            if (p > 0.78 && p - dt * 0.22 <= 0.78) c.hit = Math.min(1, c.hit + 0.6);
            a *= block * fieldAmt + (1 - fieldAmt);
          }
          a *= (1 - p * 0.2) * (0.35 + 0.65 * Math.max(ambientAmt, fieldAmt)) + offAmt * 0.15;
          if (!live) a *= 0.7;
          r.material.opacity = a * 0.5;
          color.copy(accent);
          if (offAmt > 0.5) color.set(0x8d95a6);
          r.material.color.copy(color);
        }
      }

      // EQ bars.
      const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 * 1.05)), 12);
      for (let i = 0; i < BARS; i++) {
        const ang = (i / BARS) * Math.PI * 2;
        const u = Math.abs(((i / BARS) * 2) % 2 - 1); // mirrored: 0 at back, 1 at front
        const g = eqGain(1 - u, s);
        eqSamples[i] = g;
        const music = 0.5 + 0.5 * Math.sin(t * (2.1 + u * 4.3) + i * 0.71) * Math.sin(t * 1.3 + i * 0.37);
        const target = 0.04 + Math.max(0, (g + 10) / 20) * 0.24 + music * 0.08 * (live ? 1 : 0.6) + beat * Math.max(0, 1 - u * 3) * 0.14;
        barHeights[i] += (target - barHeights[i]) * Math.min(1, dt * 10);
        dummy.position.set(Math.sin(ang) * 1.78, FLOOR_Y, Math.cos(ang) * 1.78);
        dummy.rotation.y = ang;
        dummy.scale.set(1, barHeights[i], 1);
        dummy.updateMatrix();
        bars.setMatrixAt(i, dummy.matrix);
        const warm = Math.max(0, Math.min(1, (g + 2) / 12));
        color.copy(accent).lerp(WHITE, warm * 0.55).multiplyScalar(0.55 + warm * 0.6);
        bars.setColorAt(i, color);
      }
      bars.instanceMatrix.needsUpdate = true;
      bars.instanceColor.needsUpdate = true;
      if (beat > 0.6 && (s.eqBass > 2 || eqSamples[0] > 3)) H().thump(Math.min(1, (s.eqBass + Math.max(0, eqSamples[0])) / 12));
      floorRing.material.color.copy(accent);

      // Dust.
      for (let i = 0; i < DUST; i++) {
        dustPos[i * 3 + 1] += dustVel[i] * dt;
        dustPos[i * 3] += Math.sin(t * 0.3 + i) * dt * 0.02;
        if (dustPos[i * 3 + 1] > 3) dustPos[i * 3 + 1] = -2;
      }
      dustGeo.attributes.position.needsUpdate = true;
      dust.material.color.copy(accent).lerp(WHITE, 0.6);

      // DSEE sparkles rise off both cups.
      dseeAmt += ((s.dsee ? 1 : 0) - dseeAmt) * k;
      sparkMat.opacity = dseeAmt * 0.7;
      if (dseeAmt > 0.01) {
        for (let i = 0; i < SPARK; i++) {
          sparkLife[i] += dt * (0.25 + sparkSeed[i * 3] * 0.35);
          if (sparkLife[i] > 1) sparkLife[i] -= 1;
          const side = sparkSeed[i * 3 + 2] > 0 ? "R" : "L";
          H().sides[side].group.getWorldPosition(tmp);
          const a = sparkSeed[i * 3 + 1] * Math.PI * 2;
          const L = sparkLife[i];
          sparkPos[i * 3] = tmp.x + sparkSeed[i * 3 + 2] * (0.25 + L * 0.35);
          sparkPos[i * 3 + 1] = tmp.y + Math.sin(a) * 0.45 + L * 0.9;
          sparkPos[i * 3 + 2] = tmp.z + Math.cos(a) * 0.38;
        }
        sparkGeo.attributes.position.needsUpdate = true;
      }

      // Multipoint orbs.
      top.set(0, 1.3 + H().root.position.y, 0);
      orbs[1].vis += ((s.multipoint ? 1 : 0) - orbs[1].vis) * k;
      orbs.forEach((o, i) => {
        const sp = 0.22 + i * 0.07;
        const a = t * sp + i * Math.PI;
        const r = 2.9;
        o.orb.position.set(Math.cos(a) * r, 1.0 + Math.sin(t * 0.6 + i * 2) * 0.3 + (i ? -0.45 : 0), Math.sin(a) * r * 0.6 - 1.1);
        const v = o.vis * (live ? 1 : 0.4);
        o.orb.material.opacity = v;
        o.halo.material.opacity = v * 0.55;
        o.halo.material.color.copy(accent);
        o.orb.visible = o.line.visible = v > 0.01;
        curve.v0.copy(o.orb.position);
        curve.v1.copy(o.orb.position).add(top).multiplyScalar(0.5).add(UP);
        curve.v2.copy(top);
        const arr = o.line.geometry.attributes.position.array;
        for (let j = 0; j <= 32; j++) { curve.getPoint(j / 32, tmp); arr[j * 3] = tmp.x; arr[j * 3 + 1] = tmp.y; arr[j * 3 + 2] = tmp.z; }
        o.line.geometry.attributes.position.needsUpdate = true;
        o.line.computeLineDistances();
        o.line.material.opacity = v * 0.45;
        o.line.material.color.copy(accent);
        o.line.material.dashSize = 0.05;
        o.line.material.gapSize = 0.06;
      });
    },
  };
}
