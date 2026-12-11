/*
 * Material hoist 3D models (three.js r147, classic script build).
 *
 * Two designs from the project plan:
 *   A  Building-mounted multi-storey hoist (recommended). Ladder mast in 3 m bolt-on
 *      sections, seated on the building's ground slab, tied at every floor (bolted,
 *      or clamped to a column where drilling is not allowed). Serves 4 landings to 9 m.
 *   B  Earlier single-storey smart prototype. 4.5 m square lattice mast on its own
 *      concrete pad, one tie to a 3 m slab.
 * Both share the same home-made winch, guided platform and ESP32 control box.
 *
 * Units are metres, Y is up. The building face is on +x, the loading side of the
 * platform is +z, the winch sits behind the mast on -z.
 *
 * Usage: const m = HoistModels.build(THREE, scene, 'A'); m.setPlatformY(3); m.setLoad(100);
 */
(function (root) {
  'use strict';

  function materials(THREE) {
    const s = (color, metalness, roughness, extra) =>
      new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra || {}));
    return {
      yellow: s(0xe0a11b, 0.35, 0.5), steel: s(0x55595f, 0.6, 0.45), galv: s(0xbfc4ca, 0.85, 0.3),
      bolt: s(0x8d9298, 0.8, 0.35), conc: s(0xa9a397, 0, 0.95), concDark: s(0x928c80, 0, 0.95),
      soil: s(0x9a8868, 0, 1), block: s(0x8e8c86, 0, 0.95), ply: s(0xc08f55, 0, 0.8),
      rubber: s(0x1e1e1e, 0, 0.9), rope: s(0x6f6b63, 0.7, 0.45), red: s(0xc62f1d, 0.2, 0.45),
      green: s(0x2a8a4a, 0.2, 0.45), gearbox: s(0x2a5590, 0.45, 0.4), motor: s(0x4f6a82, 0.5, 0.4),
      white: s(0xe8e6e0, 0.05, 0.55), black: s(0x26282b, 0.3, 0.5), lens: s(0x7a0d0d, 0.1, 0.15),
      lcd: s(0x9ad04b, 0, 0.3, { emissive: 0x3c5a12, emissiveIntensity: 0.9 }),
      beacon: s(0xf39c12, 0.1, 0.3, { emissive: 0x7a3d00, emissiveIntensity: 0.6 }),
      copper: s(0xb87333, 0.8, 0.35), timber: s(0xa47744, 0, 0.85), cement: s(0xd9d4c7, 0, 0.9),
      rebar: s(0x6b4a32, 0.6, 0.6)
    };
  }

  function textTexture(THREE, lines, w, h, bg, fg) {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lh = h / (lines.length + 0.6);
    lines.forEach((l, i) => { g.font = (i === 0 ? '700 ' : '600 ') + Math.round(lh * (i === 0 ? 0.72 : 0.55)) + 'px Arial, sans-serif'; g.fillText(l, w / 2, lh * (i + 0.8)); });
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t;
  }

  function blockTexture(THREE) {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas'); c.width = 256; c.height = 128;
    const g = c.getContext('2d'); g.fillStyle = '#8e8c86'; g.fillRect(0, 0, 256, 128);
    g.strokeStyle = '#6f6d68'; g.lineWidth = 4;
    for (let r = 0; r < 4; r++) {
      const y = r * 32; g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke();
      for (let x = (r % 2) * 64; x < 256; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); }
    }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.encoding = THREE.sRGBEncoding; return t;
  }

  function Builder(THREE, M) {
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const UP = V(0, 1, 0);
    const put = (p, geo, mat, x, y, z) => {
      const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0);
      m.castShadow = true; m.receiveShadow = true; p.add(m); return m;
    };
    const box = (p, w, h, d, mat, x, y, z) => put(p, new THREE.BoxGeometry(w, h, d), mat, x, y, z);
    const cyl = (p, r, len, mat, x, y, z, axis, seg) => {
      const m = put(p, new THREE.CylinderGeometry(r, r, len, seg || 24), mat, x, y, z);
      if (axis === 'x') m.rotation.z = Math.PI / 2; if (axis === 'z') m.rotation.x = Math.PI / 2; return m;
    };
    const orient = (m, a, b) => {
      const A = V(...a), B = V(...b), d = B.clone().sub(A);
      m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); return m;
    };
    const len = (a, b) => V(...a).distanceTo(V(...b));
    const rod = (p, a, b, r, mat, seg) => orient(put(p, new THREE.CylinderGeometry(r, r, len(a, b), seg || 8), mat), a, b);
    const bar = (p, a, b, s, mat) => orient(put(p, new THREE.BoxGeometry(s, len(a, b), s), mat), a, b);
    const flat = (p, a, b, w, t, mat) => orient(put(p, new THREE.BoxGeometry(w, len(a, b), t), mat), a, b);
    // Equal angle along an axis. (hu, hv) is the heel in the two other coordinates,
    // du / dv (+1 or -1) say which way each leg runs from the heel.
    const angle = (p, axis, from, to, hu, hv, du, dv, size, t, mat) => {
      const L = to - from, c = (from + to) / 2, g = new THREE.Group(); p.add(g);
      [[size, t], [t, size]].forEach(([su, sv]) => {
        const cu = hu + du * su / 2, cv = hv + dv * sv / 2;
        if (axis === 'y') box(g, su, L, sv, mat, cu, c, cv);
        if (axis === 'x') box(g, L, su, sv, mat, c, cu, cv);
        if (axis === 'z') box(g, su, sv, L, mat, cu, cv, c);
      });
      return g;
    };
    // Hex bolt head (and optional nut) on an axis, d = bolt diameter.
    const bolt = (p, x, y, z, axis, d) => {
      d = d || 0.012; const m = cyl(p, d * 0.95, d * 0.65, M.bolt, x, y, z, axis, 6);
      if (axis === 'y' || !axis) m.rotation.y = Math.PI / 6; return m;
    };
    class Helix extends THREE.Curve {
      constructor(r, a0, a1, turns, axis) { super(); this.r = r; this.a0 = a0; this.a1 = a1; this.turns = turns; this.axis = axis; }
      getPoint(t, out = new THREE.Vector3()) {
        const a = t * this.turns * Math.PI * 2, s = this.a0 + (this.a1 - this.a0) * t;
        return this.axis === 'x' ? out.set(s, Math.cos(a) * this.r, Math.sin(a) * this.r) : out.set(Math.cos(a) * this.r, s, Math.sin(a) * this.r);
      }
    }
    const helix = (p, r, a0, a1, turns, wire, mat, axis, x, y, z) => {
      const m = put(p, new THREE.TubeGeometry(new Helix(r, a0, a1, turns, axis), Math.ceil(turns * 20), wire, 6, false), mat, x, y, z);
      m.castShadow = false; return m;
    };
    const spring = (p, x, y0, y1, z) => { helix(p, 0.035, y0, y1, 6, 0.005, M.galv, 'y', x, 0, z); box(p, 0.09, 0.012, 0.09, M.rubber, x, y1 + 0.006, z); };
    // Grooved pulley with its axle along x.
    const pulley = (p, x, y, z, R, w) => {
      const pts = [[0.012, -w / 2], [R, -w / 2], [R, -w / 2 + 0.004], [R - 0.014, -0.003], [R - 0.014, 0.003], [R, w / 2 - 0.004], [R, w / 2], [0.012, w / 2]]
        .map(([a, b]) => new THREE.Vector2(a, b));
      const m = put(p, new THREE.LatheGeometry(pts, 32), M.galv, x, y, z); m.rotation.z = Math.PI / 2;
      cyl(p, 0.022, w + 0.02, M.steel, x, y, z, 'x'); bolt(p, x - w / 2 - 0.012, y, z, 'x', 0.014); bolt(p, x + w / 2 + 0.012, y, z, 'x', 0.014);
      return m;
    };
    const ropeLine = (p, pts, r) => {
      for (let i = 0; i < pts.length - 1; i++) rod(p, pts[i], pts[i + 1], r || 0.003, M.rope, 6);
      pts.slice(1, -1).forEach(q => put(p, new THREE.SphereGeometry(r || 0.003, 6, 4), M.rope, ...q));
    };
    const plaque = (p, lines, w, h, x, y, z, ry, bg, fg) => {
      const tex = textTexture(THREE, lines, 512, Math.round(512 * h / w), bg || '#ffffff', fg || '#111111');
      const mat = tex ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }) : M.white;
      const m = box(p, w, h, 0.004, mat, x, y, z); m.rotation.y = ry || 0; return m;
    };
    return { V, put, box, cyl, rod, bar, flat, angle, bolt, helix, spring, pulley, ropeLine, plaque, Helix };
  }

  // ---------------------------------------------------------------- shared parts
  const PZ = 0.42;          // platform centre line (z), also the front rope line
  const DRUM_Z = -0.85;     // winch drum axis (z)
  const SHAFT_H = 0.36;     // drum shaft height above the winch frame base
  const DRUM_R = 0.058;     // rope centre radius on the drum
  const PULLEY_R = 0.07;
  const REAR_PZ = DRUM_Z + DRUM_R + PULLEY_R;   // rear pulley centre so the rope runs plumb
  const FRONT_PZ = PZ - PULLEY_R;               // front pulley centre so the rope runs plumb

  function winch(B, M, THREE, parent) {
    const g = new THREE.Group(); parent.add(g);
    const H = SHAFT_H;
    // frame: two channels on the slab, two cross channels, foot plates with anchors
    [-0.22, 0.22].forEach(z => {
      const s = z < 0 ? -1 : 1;
      B.box(g, 1.2, 0.1, 0.006, M.steel, 0, 0.05, z);
      B.box(g, 1.2, 0.006, 0.05, M.steel, 0, 0.003, z - s * 0.025);
      B.box(g, 1.2, 0.006, 0.05, M.steel, 0, 0.097, z - s * 0.025);
    });
    [-0.56, 0.56].forEach(x => B.box(g, 0.05, 0.1, 0.39, M.steel, x, 0.05, 0));
    [[-0.6, -0.26], [0.6, -0.26], [-0.6, 0.26], [0.6, 0.26]].forEach(([x, z]) => { B.box(g, 0.12, 0.01, 0.1, M.steel, x, 0.005, z); B.bolt(g, x, 0.016, z, 'y', 0.014); });
    // pedestals and pillow blocks
    [-0.24, 0.2].forEach(x => {
      B.box(g, 0.12, H - 0.145, 0.16, M.steel, x, 0.1 + (H - 0.145) / 2, 0);
      B.box(g, 0.05, 0.025, 0.17, M.black, x, H - 0.0325, 0);
      B.cyl(g, 0.042, 0.045, M.black, x, H, 0, 'x');
      B.cyl(g, 0.004, 0.02, M.copper, x, H + 0.05, 0, null, 8);
      B.bolt(g, x, H - 0.018, -0.065, 'y'); B.bolt(g, x, H - 0.018, 0.065, 'y');
    });
    B.cyl(g, 0.0125, 0.72, M.galv, 0.0, H, 0, 'x');
    // drum with rope wraps, flanges, ratchet wheel and encoder disc
    const drum = new THREE.Group(); drum.position.set(0, H, 0); g.add(drum);
    B.cyl(drum, 0.052, 0.3, M.steel, 0, 0, 0, 'x', 32);
    B.cyl(drum, 0.12, 0.01, M.yellow, -0.155, 0, 0, 'x', 32); B.cyl(drum, 0.12, 0.01, M.yellow, 0.155, 0, 0, 'x', 32);
    B.helix(drum, DRUM_R, -0.145, 0.145, 22, 0.003, M.rope, 'x', 0, 0, 0);
    B.helix(drum, DRUM_R + 0.006, -0.14, 0.12, 19, 0.003, M.rope, 'x', 0, 0, 0);
    B.cyl(drum, 0.09, 0.012, M.steel, -0.185, 0, 0, 'x', 32);
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2, t = B.box(drum, 0.012, 0.022, 0.014, M.steel, -0.185, Math.sin(a) * 0.095, Math.cos(a) * 0.095);
      t.rotation.x = -a; t.rotateZ(0);
    }
    B.cyl(drum, 0.07, 0.004, M.galv, -0.31, 0, 0, 'x', 32);
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; B.cyl(drum, 0.008, 0.01, M.black, -0.314, Math.sin(a) * 0.055, Math.cos(a) * 0.055, 'x', 12); }
    // pawl on its post, held onto the ratchet by a spring
    B.box(g, 0.04, H - 0.04, 0.04, M.steel, -0.185, 0.1 + (H - 0.04) / 2 - 0.05, -0.15);
    const pawl = B.flat(g, [-0.185, H + 0.07, -0.15], [-0.185, H + 0.095, -0.07], 0.012, 0.02, M.red);
    B.helix(g, 0.006, -0.13, -0.09, 6, 0.0015, M.galv, 'y', 0, 0, 0).position.set(-0.17, H + 0.04, -0.11);
    B.bolt(g, -0.2, H + 0.07, -0.15, 'x', 0.01);
    // hall sensor for the encoder
    B.box(g, 0.012, 0.13, 0.03, M.steel, -0.31, H - 0.08 + 0.02, 0.095);
    B.box(g, 0.02, 0.018, 0.02, M.black, -0.3, H + 0.06, 0.07);
    // jaw coupling and its guard
    B.cyl(g, 0.034, 0.04, M.galv, 0.27, H, 0, 'x'); B.cyl(g, 0.034, 0.012, M.rubber, 0.297, H, 0, 'x'); B.cyl(g, 0.034, 0.04, M.galv, 0.322, H, 0, 'x');
    B.box(g, 0.12, 0.004, 0.11, M.yellow, 0.295, H + 0.06, 0);
    B.box(g, 0.12, 0.11, 0.004, M.yellow, 0.295, H + 0.005, 0.055); B.box(g, 0.12, 0.11, 0.004, M.yellow, 0.295, H + 0.005, -0.055);
    // worm gearbox (output along x, input along z) on a pedestal
    const GX = 0.42;
    B.box(g, 0.16, H - 0.17, 0.2, M.steel, GX, 0.1 + (H - 0.17) / 2, -0.02);
    B.box(g, 0.13, 0.17, 0.15, M.gearbox, GX, H - 0.005, 0);
    B.cyl(g, 0.062, 0.2, M.gearbox, GX, H - 0.065, -0.03, 'z');
    for (let i = 0; i < 4; i++) B.box(g, 0.006, 0.12, 0.13, M.gearbox, GX + 0.07, H - 0.01, -0.0 + (i - 1.5) * 0.0 + 0).position.z = (i - 1.5) * 0.035;
    B.cyl(g, 0.045, 0.012, M.gearbox, GX - 0.07, H, 0, 'x');
    B.cyl(g, 0.009, 0.02, M.red, GX, H + 0.095, 0, null, 10);
    B.plaque(g, ['WORM 40:1'], 0.07, 0.035, GX + 0.001, H + 0.01, 0.0761, 0, '#d9dde2', '#111');
    // 1 hp single phase motor on the worm input (axis z)
    const MY = H - 0.065, MZ0 = -0.13;
    B.cyl(g, 0.08, 0.012, M.motor, GX, MY, MZ0 - 0.006, 'z', 32);
    B.cyl(g, 0.078, 0.24, M.motor, GX, MY, MZ0 - 0.132, 'z', 32);
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2, f = B.box(g, 0.006, 0.014, 0.2, M.motor, GX + Math.cos(a) * 0.084, MY + Math.sin(a) * 0.084, MZ0 - 0.13);
      f.rotation.z = a + Math.PI / 2;
    }
    B.cyl(g, 0.074, 0.07, M.black, GX, MY, MZ0 - 0.29, 'z', 32);
    for (let i = 1; i < 4; i++) B.cyl(g, 0.074 - i * 0.018, 0.004, M.galv, GX, MY, MZ0 - 0.326, 'z', 24);
    B.box(g, 0.085, 0.05, 0.085, M.motor, GX, MY + 0.1, MZ0 - 0.12);
    B.cyl(g, 0.022, 0.08, M.black, GX + 0.06, MY + 0.08, MZ0 - 0.23, 'z', 16);
    B.box(g, 0.17, 0.02, 0.18, M.motor, GX, MY - 0.082, MZ0 - 0.13);
    B.box(g, 0.17, MY - 0.092 - 0.1, 0.2, M.steel, GX, 0.1 + (MY - 0.192) / 2, MZ0 - 0.13);
    B.plaque(g, ['0.75 kW  1 HP', '230 V  1400 rpm'], 0.06, 0.035, GX + 0.0, MY + 0.06, MZ0 - 0.07, 0, '#d9dde2', '#111').rotation.x = -0.4;
    return { group: g, drum, ropeExit: [0, H, DRUM_R] };
  }

  function platform(B, M, THREE, parent) {
    // Local origin: centre line x = 0, z = 0 (mast front), y = 0 at the platform floor top.
    const g = new THREE.Group(); parent.add(g);
    const z0 = 0.12, z1 = 0.72, x1 = 0.4;
    // floor frame (40 x 40 angle), bearers, load cells, plywood floor
    B.angle(g, 'x', -x1, x1, -0.022, z0, -1, 1, 0.04, 0.004, M.yellow);
    B.angle(g, 'x', -x1, x1, -0.022, z1, -1, -1, 0.04, 0.004, M.yellow);
    B.angle(g, 'z', z0, z1, -x1, -0.022, 1, -1, 0.04, 0.004, M.yellow);
    B.angle(g, 'z', z0, z1, x1, -0.022, -1, -1, 0.04, 0.004, M.yellow);
    [0.3, 0.54].forEach(z => B.box(g, 0.76, 0.03, 0.03, M.yellow, 0, -0.05, z));
    [[-0.33, 0.2], [0.33, 0.2], [-0.33, 0.64], [0.33, 0.64]].forEach(([x, z]) => {
      B.box(g, 0.07, 0.022, 0.03, M.galv, x, -0.029, z); B.cyl(g, 0.002, 0.08, M.black, x + 0.06, -0.03, z, 'x', 6);
    });
    B.box(g, 0.8, 0.018, 0.6, M.ply, 0, -0.009, PZ);
    // toe boards and guard posts, rails and mesh on the open sides
    B.box(g, 0.8, 0.15, 0.004, M.yellow, 0, 0.075, z1 - 0.002);
    B.box(g, 0.004, 0.15, 0.6, M.yellow, -x1 + 0.002, 0.075, PZ);
    [[-x1, z0, 1, 1], [-x1, z1, 1, -1], [x1, z1, -1, -1], [x1, z0, -1, 1]].forEach(([x, z, du, dv]) => B.angle(g, 'y', -0.04, 1.02, x, z, du, dv, 0.03, 0.003, M.yellow));
    [0.5, 1.0].forEach(y => { B.rod(g, [-x1, y, z0], [-x1, y, z1], 0.012, M.yellow); B.rod(g, [-x1, y, z1], [x1, y, z1], 0.012, M.yellow); });
    for (let z = z0 + 0.05; z < z1 - 0.01; z += 0.05) B.rod(g, [-x1 + 0.006, 0.15, z], [-x1 + 0.006, 0.98, z], 0.002, M.galv, 4);
    for (let x = -x1 + 0.05; x < x1 - 0.01; x += 0.05) B.rod(g, [x, 0.15, z1 - 0.006], [x, 0.98, z1 - 0.006], 0.002, M.galv, 4);
    for (let y = 0.25; y < 0.98; y += 0.1) { B.rod(g, [-x1 + 0.006, y, z0], [-x1 + 0.006, y, z1], 0.002, M.galv, 4); B.rod(g, [-x1, y, z1 - 0.006], [x1, y, z1 - 0.006], 0.002, M.galv, 4); }
    // hinged mesh gate on the building side (+x)
    const gx = x1 + 0.01;
    B.rod(g, [gx, 0.05, z0 + 0.03], [gx, 0.95, z0 + 0.03], 0.01, M.red); B.rod(g, [gx, 0.05, z1 - 0.03], [gx, 0.95, z1 - 0.03], 0.01, M.red);
    B.rod(g, [gx, 0.05, z0 + 0.03], [gx, 0.05, z1 - 0.03], 0.01, M.red); B.rod(g, [gx, 0.95, z0 + 0.03], [gx, 0.95, z1 - 0.03], 0.01, M.red);
    for (let z = z0 + 0.08; z < z1 - 0.04; z += 0.05) B.rod(g, [gx, 0.06, z], [gx, 0.94, z], 0.002, M.galv, 4);
    [0.2, 0.8].forEach(y => B.cyl(g, 0.014, 0.05, M.steel, gx, y, z0 + 0.03, null, 12));
    B.box(g, 0.03, 0.04, 0.05, M.black, gx + 0.012, 0.6, z1 - 0.04);
    B.plaque(g, ['SWL 100 kg', 'MATERIALS ONLY', 'NO RIDING'], 0.3, 0.16, 0, 0.75, z1 + 0.004, 0, '#ffd23f', '#111');
    // carriage: two posts, cross members, roller sets on the rail flanges, safety dogs
    [-0.2, 0.2].forEach(x => {
      const s = Math.sign(x);
      B.box(g, 0.04, 1.12, 0.04, M.steel, x, 0.47, 0.1);
      [0.0, 0.95].forEach(y => {
        B.box(g, 0.1, 0.09, 0.008, M.steel, x, y, 0.062);
        [x + s * 0.027, x - s * 0.031].forEach(rx => {
          B.cyl(g, 0.024, 0.022, M.rubber, rx, y, 0.03, 'z', 20); B.cyl(g, 0.012, 0.024, M.galv, rx, y, 0.03, 'z', 12);
          B.rod(g, [rx, y, 0.03], [rx, y, 0.062], 0.006, M.galv, 8);
        });
      });
      const dog = B.box(g, 0.03, 0.07, 0.03, M.red, x + s * 0.03, -0.1, 0.03); dog.rotation.z = s * 0.25;
      B.helix(g, 0.007, -0.2, -0.14, 5, 0.0015, M.galv, 'y', 0, 0, 0).position.set(x + s * 0.03, 0, 0.055);
    });
    [-0.03, 1.0].forEach(y => B.box(g, 0.44, 0.04, 0.04, M.steel, 0, y, 0.1));
    B.flat(g, [-0.2, -0.03, 0.1], [0.2, 1.0, 0.1], 0.03, 0.006, M.steel);
    B.box(g, 0.03, 0.04, 0.003, M.yellow, -0.27, 0.12, 0.02);
    // bridle: shackle and four legs to the corner lugs
    const S = [0, 1.32, PZ];
    const sh = B.put(g, new THREE.TorusGeometry(0.025, 0.006, 8, 20), M.galv, ...S); sh.rotation.y = Math.PI / 2;
    [[-0.37, 0.15], [0.37, 0.15], [-0.37, 0.69], [0.37, 0.69]].forEach(([x, z]) => { B.ropeLine(g, [[0, 1.3, PZ], [x, 1.02, z]], 0.0035); B.box(g, 0.03, 0.03, 0.006, M.steel, x, 1.02, z); });
    // load: sandcrete blocks (about 23 kg each)
    const load = new THREE.Group(); g.add(load);
    return { group: g, load, z0, z1, x1 };
  }

  function setLoad(B, M, load, kg) {
    while (load.children.length) load.remove(load.children[0]);
    const n = Math.round(kg / 23);
    for (let i = 0; i < n; i++) {
      const row = Math.floor(i / 3), k = i % 3;
      const b = B.box(load, 0.45, 0.225, 0.225, M.block, -0.08, 0.1125 + row * 0.227, 0.2 + k * 0.23);
      B.box(load, 0.12, 0.226, 0.12, M.concDark, -0.18, 0.1125 + row * 0.227, 0.2 + k * 0.23).scale.set(1, 1.001, 1);
      B.box(load, 0.12, 0.226, 0.12, M.concDark, 0.02, 0.1125 + row * 0.227, 0.2 + k * 0.23).scale.set(1, 1.001, 1);
      b.userData.block = true;
    }
  }

  function controlBox(B, M, THREE, parent, x, z) {
    const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
    B.box(g, 0.25, 0.012, 0.25, M.steel, 0, 0.006, 0);
    [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].forEach(([a, b]) => B.bolt(g, a, 0.016, b, 'y'));
    B.box(g, 0.05, 1.05, 0.05, M.steel, 0, 0.53, -0.04);
    B.box(g, 0.32, 0.42, 0.16, M.white, 0, 1.25, 0.04);
    B.box(g, 0.3, 0.4, 0.004, M.white, 0, 1.25, 0.122);
    [1.12, 1.38].forEach(y => B.cyl(g, 0.006, 0.03, M.galv, -0.155, y, 0.122, null, 8));
    B.box(g, 0.17, 0.055, 0.006, M.black, 0, 1.38, 0.126);
    B.box(g, 0.15, 0.04, 0.004, M.lcd, 0, 1.38, 0.13);
    [-0.09, -0.03, 0.03, 0.09].forEach((bx, i) => { B.cyl(g, 0.016, 0.02, M.green, bx, 1.27, 0.132, 'z', 16); });
    B.cyl(g, 0.016, 0.02, M.black, 0, 1.21, 0.132, 'z', 16);
    B.plaque(g, ['G   1   2   3'], 0.2, 0.025, 0, 1.3, 0.1245, 0, '#e8e6e0', '#111');
    B.box(g, 0.09, 0.09, 0.006, M.yellow, 0.06, 1.1, 0.126);
    B.cyl(g, 0.03, 0.03, M.red, 0.06, 1.1, 0.145, 'z', 24);
    B.cyl(g, 0.012, 0.03, M.black, -0.07, 1.1, 0.135, 'z', 12);
    B.plaque(g, ['HOIST CONTROL', 'ESP32  SMART LIFT'], 0.24, 0.06, 0, 1.5, 0.125, 0, '#2a2d31', '#ffd23f');
    B.cyl(g, 0.012, 0.03, M.black, -0.08, 1.025, 0.04, null, 10); B.cyl(g, 0.012, 0.03, M.black, 0.08, 1.025, 0.04, null, 10);
    return g;
  }

  function stage(THREE, scene, opts) {
    opts = opts || {};
    scene.background = new THREE.Color(opts.sky || 0xcfdbe4);
    scene.fog = new THREE.Fog(opts.sky || 0xcfdbe4, 30, 70);
    scene.add(new THREE.HemisphereLight(0xeef3ff, 0x7a6c56, 0.55));
    const sun = new THREE.DirectionalLight(0xfff4e0, 1.05);
    sun.position.set(-7, 16, 11); sun.castShadow = true;
    sun.shadow.mapSize.set(opts.shadow || 2048, opts.shadow || 2048);
    Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 13, bottom: -4, near: 1, far: 50 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.target.position.set(1.5, 3, 0);
    scene.add(sun); scene.add(sun.target);
    const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35); fill.position.set(9, 6, -6); scene.add(fill);
    return sun;
  }

  // ---------------------------------------------------------------- variant A
  function buildA(THREE, scene, M, B) {
    const root3 = new THREE.Group(); scene.add(root3);
    const MT = 10.6, FLOORS = [3, 6, 9], XE = 0.62;
    const labels = [];
    const L = (text, pos, parent) => labels.push({ text, pos, parent: parent || root3 });
    // ground and the building's ground slab (the hoist's only support at the base)
    const soil = B.put(root3, new THREE.CircleGeometry(40, 64), M.soil, 0, -0.151, 0); soil.rotation.x = -Math.PI / 2; soil.castShadow = false;
    B.box(root3, 8.0, 0.15, 5.0, M.conc, 2.3, -0.075, 0.45);
    // columns, beams, slabs, starter bars
    const colX = [0.78, 3.35, 5.95], colZ = [-1.05, 1.95];
    colX.forEach(x => colZ.forEach(z => {
      B.box(root3, 0.23, 9, 0.23, M.conc, x, 4.5, z);
      [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]].forEach(([a, b]) => B.rod(root3, [x + a, 9, z + b], [x + a, 9.7, z + b], 0.008, M.rebar, 6));
    }));
    FLOORS.forEach(f => {
      B.box(root3, 5.55, 0.15, 3.6, M.conc, XE + 2.775, f - 0.075, 0.45);
      B.box(root3, 0.3, 0.3, 3.6, M.concDark, XE + 0.15, f - 0.3, 0.45);
      colZ.forEach(z => B.box(root3, 5.4, 0.3, 0.23, M.concDark, XE + 2.7, f - 0.3, z));
      // edge protection with a loading gap opposite the platform, and a drop bar across it
      for (let z = -1.25; z <= 2.21; z += 0.9) if (z < -0.05 || z > 0.95) B.rod(root3, [XE + 0.05, f, z], [XE + 0.05, f + 1.0, z], 0.012, M.yellow);
      [0.5, 1.0].forEach(h => { B.rod(root3, [XE + 0.05, f + h, -1.25], [XE + 0.05, f + h, -0.05], 0.012, M.yellow); B.rod(root3, [XE + 0.05, f + h, 0.95], [XE + 0.05, f + h, 2.15], 0.012, M.yellow); });
      B.rod(root3, [XE + 0.05, f + 1.0, -0.05], [XE + 0.05, f + 1.0, 0.95], 0.015, M.red);
    });
    // blockwork walls (ground and first floor) with a window opening
    const bt = blockTexture(THREE), wallMat = bt ? new THREE.MeshStandardMaterial({ map: bt, roughness: 0.95 }) : M.block;
    const wall = (w, h, d, x, y, z, rw, rh) => { const m = B.box(root3, w, h, d, wallMat.clone ? wallMat.clone() : wallMat, x, y, z); if (m.material.map) { m.material.map = bt.clone(); m.material.map.needsUpdate = true; m.material.map.repeat.set(rw, rh); } return m; };
    wall(0.15, 2.7, 2.77, 5.95, 1.35, 0.45, 6, 6); wall(0.15, 2.55, 2.77, 5.95, 4.27, 0.45, 6, 6);
    wall(2.34, 0.9, 0.15, 2.07, 0.45, -1.05, 5, 2); wall(2.34, 0.7, 0.15, 2.07, 2.5, -1.05, 5, 2);
    wall(0.6, 1.1, 0.15, 1.2, 1.45, -1.05, 1.3, 2.4); wall(0.6, 1.1, 0.15, 2.94, 1.45, -1.05, 1.3, 2.4);
    // props under the top slab, materials waiting on each floor
    [[2.0, -0.4], [2.0, 1.3], [4.2, -0.4], [4.2, 1.3]].forEach(([x, z]) => { B.cyl(root3, 0.024, 2.6, M.galv, x, 7.15, z, null, 12); B.box(root3, 0.15, 0.01, 0.15, M.steel, x, 8.545, z); B.box(root3, 0.15, 0.01, 0.15, M.steel, x, 6.005, z); });
    [3, 6].forEach(f => { B.box(root3, 1.0, 0.1, 0.8, M.timber, 1.5, f + 0.05, 1.4); for (let i = 0; i < 8; i++) B.box(root3, 0.45, 0.225, 0.225, M.block, 1.25 + (i % 2) * 0.47, f + 0.21 + Math.floor(i / 4) * 0.227, 1.15 + (Math.floor(i / 2) % 2) * 0.23); });
    for (let i = 0; i < 6; i++) B.box(root3, 0.6, 0.12, 0.4, M.cement, -1.0 + (i % 3) * 0.62, 0.06 + Math.floor(i / 3) * 0.12, 1.9);
    L('Building under construction: ground + 3 floors', [3.6, 9.9, 2.2]);
    L('Floor slabs at 3, 6 and 9 m', [3.0, 6.1, 2.3]);

    // seat bracket on the ground slab, with buffer springs
    B.box(root3, 0.7, 0.02, 0.34, M.steel, 0, 0.01, -0.02);
    [[-0.3, -0.15], [0.3, -0.15], [-0.3, 0.11], [0.3, 0.11]].forEach(([x, z]) => B.bolt(root3, x, 0.026, z, 'y', 0.016));
    [-0.2, 0.2].forEach(x => { B.box(root3, 0.1, 0.08, 0.12, M.steel, x, 0.06, 0.0); B.flat(root3, [x, 0.02, -0.12], [x, 0.1, -0.06], 0.01, 0.06, M.steel); });
    B.box(root3, 0.7, 0.012, 0.28, M.steel, 0, 0.006, PZ);
    [-0.25, 0.25].forEach(x => B.spring(root3, x, 0.012, 0.13, PZ));
    L('Seat bracket bolted to the ground slab (no foundation)', [-0.35, 0.25, -0.15]);
    L('Buffer springs', [0.3, 0.2, PZ + 0.2]);

    // ladder mast: two 50 x 50 x 5 angle rails in 3 m sections, rungs and diagonals behind
    const joints = [3.1, 6.1, 9.1], R = 0.2;
    const cuts = [0.1].concat(joints).concat([MT]);
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = cuts.at(i) + (i ? 0.002 : 0), b = cuts.at(i + 1) - 0.002;
      B.angle(root3, 'y', a, b, R, 0, -1, 1, 0.05, 0.005, M.yellow);
      B.angle(root3, 'y', a, b, -R, 0, 1, 1, 0.05, 0.005, M.yellow);
    }
    // the guide flange is the leg pointing +z; the in-plane leg points inward
    joints.forEach(y => [-R, R].forEach(x => {
      B.box(root3, 0.006, 0.3, 0.05, M.galv, x + Math.sign(x) * 0.004, y, 0.025);
      [[-0.1, 0.015], [-0.1, 0.037], [0.1, 0.015], [0.1, 0.037]].forEach(([dy, dz]) => B.bolt(root3, x + Math.sign(x) * 0.011, y + dy, dz, 'x', 0.012));
    }));
    for (let y = 0.35; y < MT - 0.1; y += 0.5) {
      B.angle(root3, 'x', -R + 0.005, R - 0.005, y, 0, 1, -1, 0.025, 0.003, M.yellow);
      [-R + 0.02, R - 0.02].forEach(x => B.bolt(root3, x, y + 0.013, -0.012, 'z', 0.01));
      if (y + 0.5 < MT - 0.1) { const s = Math.round(y * 2) % 2 ? 1 : -1; B.flat(root3, [s * (R - 0.01), y, -0.012], [-s * (R - 0.01), y + 0.5, -0.012], 0.025, 0.003, M.yellow); }
    }
    L('Ladder mast: 50 x 50 x 5 angle rails, 400 mm apart', [-0.3, 8.0, 0.05]);
    L('Bolted 3 m section joint (splice plates)', [-0.3, 6.1, 0.05]);

    // wall ties: bolted to the edge beam at floors 1 and 2, clamped to a column at floor 3
    const tieBack = y => {
      B.box(root3, 0.52, 0.08, 0.04, M.steel, 0, y, -0.05);
      [-R, R].forEach(x => { B.rod(root3, [x - 0.03, y + 0.05, -0.03], [x - 0.03, y + 0.05, 0.03], 0.005, M.galv); B.rod(root3, [x + 0.03, y + 0.05, -0.03], [x + 0.03, y + 0.05, 0.03], 0.005, M.galv); B.box(root3, 0.08, 0.008, 0.01, M.galv, x, y + 0.05, 0.035); });
    };
    [3, 6].forEach(f => {
      const y = f - 0.3; tieBack(y);
      B.box(root3, 0.012, 0.22, 0.36, M.steel, XE - 0.006, y, -0.25);
      [[-0.07, -0.13], [0.07, -0.13], [-0.07, -0.37], [0.07, -0.37]].forEach(([dy, z]) => B.bolt(root3, XE - 0.016, y + dy, z, 'x', 0.014));
      B.angle(root3, 'x', 0.2, XE - 0.012, y + 0.025, -0.07, -1, -1, 0.04, 0.004, M.steel);
      B.bar(root3, [-0.2, y - 0.03, -0.07], [XE - 0.012, y - 0.03, -0.4], 0.04, M.steel);
      B.box(root3, 0.03, 0.05, 0.05, M.galv, 0.42, y + 0.005, -0.09);
    });
    L('Wall tie bolted to edge beam (2 x M12 anchors)', [0.55, 5.45, -0.55]);
    {
      const y = 7.95, cx = colX[0], cz = colZ[0]; tieBack(y);
      const o = 0.145;
      [[cx, cz - o, 'x'], [cx, cz + o, 'x'], [cx - o, cz, 'z'], [cx + o, cz, 'z']].forEach(([x, z, ax]) => ax === 'x' ? B.box(root3, 0.36, 0.08, 0.04, M.steel, x, y, z) : B.box(root3, 0.04, 0.08, 0.36, M.steel, x, y, z));
      [[cx - 0.165, cz - 0.165], [cx + 0.165, cz - 0.165], [cx - 0.165, cz + 0.165], [cx + 0.165, cz + 0.165]].forEach(([x, z]) => { B.rod(root3, [x, y - 0.06, z], [x, y + 0.06, z], 0.008, M.galv); B.bolt(root3, x, y + 0.06, z, 'y', 0.016); });
      [[cx - 0.125, cz - 0.125, 0.02, 0.23], [cx + 0.125, cz - 0.125, 0.02, 0.23]].forEach(([x, z]) => B.box(root3, 0.004, 0.07, 0.23, M.rubber, x, y, cz));
      B.bar(root3, [0.2, y, -0.07], [cx - 0.16, y, cz + 0.12], 0.04, M.steel);
      B.bar(root3, [-0.2, y - 0.03, -0.07], [cx - 0.16, y - 0.03, cz - 0.08], 0.04, M.steel);
    }
    L('Clamp-on column collar tie (no drilling)', [colX[0], 8.1, colZ[0] - 0.2]);

    // head: cap plate, head beam, knee braces, two pulleys, top limit switch, beacon
    B.box(root3, 0.52, 0.015, 0.14, M.steel, 0, MT + 0.0075, 0.02);
    const hz0 = REAR_PZ - 0.16, hz1 = FRONT_PZ + 0.16;
    B.box(root3, 0.08, 0.1, hz1 - hz0, M.yellow, 0, MT + 0.065, (hz0 + hz1) / 2);
    [-R, R].forEach(x => { B.bar(root3, [x, MT - 0.55, 0.0], [x * 0.2, MT + 0.02, hz0 + 0.1], 0.035, M.yellow); B.bar(root3, [x, MT - 0.55, 0.03], [x * 0.2, MT + 0.02, hz1 - 0.1], 0.035, M.yellow); });
    const YP = MT + 0.115 + PULLEY_R + 0.01;
    [REAR_PZ, FRONT_PZ].forEach(z => {
      B.pulley(root3, 0, YP, z, PULLEY_R, 0.03);
      [-0.03, 0.03].forEach(x => B.box(root3, 0.008, 0.12, 0.16, M.steel, x, MT + 0.15, z));
    });
    B.box(root3, 0.05, 0.04, 0.05, M.black, 0.08, MT - 0.05, FRONT_PZ + 0.02);
    B.flat(root3, [0.08, MT - 0.07, FRONT_PZ + 0.02], [0.08, MT - 0.22, FRONT_PZ + 0.1], 0.006, 0.006, M.galv);
    B.rod(root3, [0, MT + 0.115, -0.15], [0, MT + 0.4, -0.15], 0.012, M.steel);
    B.put(root3, new THREE.SphereGeometry(0.06, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.beacon, 0, MT + 0.4, -0.15);
    B.cyl(root3, 0.065, 0.03, M.black, 0, MT + 0.385, -0.15, null, 20);
    L('Head beam with two rope pulleys and top limit switch', [0, MT + 0.6, -0.2]);
    L('Warning beacon', [0, MT + 0.55, -0.4]);

    // IR landing sensors on the left rail, sensor cable conduit up the rail
    const FL = [0.2].concat(FLOORS);
    FL.forEach(f => { B.box(root3, 0.04, 0.03, 0.035, M.black, -0.25, f + 0.12, 0.02); B.cyl(root3, 0.008, 0.004, M.lens, -0.25, f + 0.12, 0.039, 'z', 12); });
    B.rod(root3, [-0.23, 0.3, -0.035], [-0.23, MT - 0.1, -0.035], 0.008, M.black, 6);
    L('IR landing sensor at every floor', [-0.42, 3.2, 0.1]);

    const common = shared(THREE, scene, M, B, root3, MT, YP, labels, L);
    // control box and conduits
    controlBox(B, M, THREE, root3, -1.0, 0.95);
    B.ropeLine(root3, [[-1.0, 1.04, 0.92], [-1.0, 0.012, 0.92], [-1.0, 0.012, -1.05], [0.42, 0.012, -1.05], [0.42, 0.12, -1.05]], 0.009);
    B.ropeLine(root3, [[-1.0, 0.04, 0.92], [-0.23, 0.04, 0.6], [-0.23, 0.04, -0.035], [-0.23, 0.3, -0.035]], 0.008);
    L('ESP32 control box: floor buttons, LCD, E-stop', [-1.0, 1.7, 1.0]);
    return Object.assign(common, { root: root3, floors: FL, names: ['Ground', 'Floor 1', 'Floor 2', 'Floor 3'], mastTop: MT,
      views: {
        overview: { p: [-8.4, 7.0, 18.6], t: [0.9, 5.5, 0.2] },
        winch: { p: [-1.5, 1.2, -2.5], t: [0.15, 0.32, -0.9] },
        platform: { p: [-1.7, 4.3, 2.4], t: [0.1, 3.45, 0.35] },
        joint: { p: [-1.2, 6.5, -1.9], t: [0.25, 5.95, -0.2] },
        clamp: { p: [-1.3, 8.7, -2.9], t: [0.45, 7.9, -0.65] },
        head: { p: [-1.6, 11.6, 1.5], t: [0, 10.75, -0.15] },
        control: { p: [-2.1, 1.65, 2.6], t: [-0.8, 1.05, 0.6] }
      } });
  }

  // ---------------------------------------------------------------- variant B
  function buildB(THREE, scene, M, B) {
    const root3 = new THREE.Group(); scene.add(root3);
    const MT = 4.6, XE = 0.62, F1 = 3.0;
    const labels = [];
    const L = (text, pos, parent) => labels.push({ text, pos, parent: parent || root3 });
    const soil = B.put(root3, new THREE.CircleGeometry(40, 64), M.soil, 0, 0, 0); soil.rotation.x = -Math.PI / 2; soil.castShadow = false;
    // concrete pad for mast and winch
    B.box(root3, 1.7, 0.12, 2.6, M.conc, -0.05, 0.06, -0.35);
    L('Concrete base pad 1.7 x 2.6 m', [-0.7, 0.2, -1.4]);
    // one-storey building
    const colX = [0.78, 3.35], colZ = [-1.05, 1.95];
    colX.forEach(x => colZ.forEach(z => { B.box(root3, 0.23, 3.6, 0.23, M.conc, x, 1.8, z); [[-0.07, -0.07], [0.07, 0.07]].forEach(([a, b]) => B.rod(root3, [x + a, 3.6, z + b], [x + a, 4.2, z + b], 0.008, M.rebar, 6)); }));
    B.box(root3, 3.0, 0.15, 3.6, M.conc, XE + 1.5, F1 - 0.075, 0.45);
    B.box(root3, 0.3, 0.3, 3.6, M.concDark, XE + 0.15, F1 - 0.3, 0.45);
    B.box(root3, 3.0, 0.1, 3.6, M.conc, XE + 1.5, 0.05, 0.45);
    for (let z = -1.25; z <= 2.21; z += 0.9) if (z < -0.05 || z > 0.95) B.rod(root3, [XE + 0.05, F1, z], [XE + 0.05, F1 + 1.0, z], 0.012, M.yellow);
    [0.5, 1.0].forEach(h => { B.rod(root3, [XE + 0.05, F1 + h, -1.25], [XE + 0.05, F1 + h, -0.05], 0.012, M.yellow); B.rod(root3, [XE + 0.05, F1 + h, 0.95], [XE + 0.05, F1 + h, 2.15], 0.012, M.yellow); });
    B.rod(root3, [XE + 0.05, F1 + 1.0, -0.05], [XE + 0.05, F1 + 1.0, 0.95], 0.015, M.red);
    B.box(root3, 1.0, 0.1, 0.8, M.timber, 1.6, F1 + 0.05, 1.4);
    for (let i = 0; i < 8; i++) B.box(root3, 0.45, 0.225, 0.225, M.block, 1.35 + (i % 2) * 0.47, F1 + 0.21 + Math.floor(i / 4) * 0.227, 1.15 + (Math.floor(i / 2) % 2) * 0.23);
    L('First floor slab at 3 m', [2.4, 3.15, 2.2]);
    // base frame with levelling screws and outriggers
    const BY = 0.12;
    [[-0.3, -0.5, 0.3, -0.5], [-0.3, 0.1, 0.3, 0.1]].forEach(([x1, z1, x2, z2]) => B.angle(root3, 'x', x1, x2, BY + 0.05, z1, -1, z1 < 0 ? 1 : -1, 0.05, 0.005, M.yellow));
    [[-0.3, -0.5, -0.3, 0.1], [0.3, -0.5, 0.3, 0.1]].forEach(([x1, z1, x2, z2]) => B.angle(root3, 'z', z1, z2, x1, BY + 0.05, x1 < 0 ? 1 : -1, -1, 0.05, 0.005, M.yellow));
    [[-0.3, -0.5], [0.3, -0.5], [-0.3, 0.1], [0.3, 0.1]].forEach(([x, z]) => { B.rod(root3, [x, BY, z], [x, BY + 0.09, z], 0.01, M.galv); B.box(root3, 0.08, 0.01, 0.08, M.steel, x, BY + 0.005, z); B.bolt(root3, x, BY + 0.06, z, 'y', 0.02); });
    L('Base frame with levelling screws', [0.45, 0.3, 0.25]);
    B.box(root3, 0.7, 0.012, 0.28, M.steel, 0, BY + 0.006, PZ);
    [-0.25, 0.25].forEach(x => B.spring(root3, x, BY + 0.012, BY + 0.11, PZ));
    // square lattice mast 400 x 400 of 40 x 40 x 4 angles; front face flanges at z = 0
    const R = 0.2, D = 0.4;
    [[R, 0, -1, 1], [-R, 0, 1, 1], [R, -D, -1, -1], [-R, -D, 1, -1]].forEach(([x, z, du, dv]) => B.angle(root3, 'y', BY + 0.05, MT, x, z, du, dv, 0.04, 0.004, M.yellow));
    for (let y = BY + 0.3; y < MT - 0.1; y += 0.5) {
      B.angle(root3, 'x', -R + 0.004, R - 0.004, y, 0, 1, -1, 0.025, 0.003, M.yellow);
      B.angle(root3, 'x', -R + 0.004, R - 0.004, y, -D, 1, 1, 0.025, 0.003, M.yellow);
      B.angle(root3, 'z', -D + 0.004, -0.004, R, y, -1, 1, 0.025, 0.003, M.yellow);
      B.angle(root3, 'z', -D + 0.004, -0.004, -R, y, 1, 1, 0.025, 0.003, M.yellow);
      if (y + 0.5 < MT - 0.1) {
        B.flat(root3, [R - 0.01, y, -0.01], [R - 0.01, y + 0.5, -D + 0.01], 0.003, 0.025, M.yellow);
        B.flat(root3, [-R + 0.01, y, -D + 0.01], [-R + 0.01, y + 0.5, -0.01], 0.003, 0.025, M.yellow);
        B.flat(root3, [-R + 0.01, y, -D + 0.01], [R - 0.01, y + 0.5, -D + 0.01], 0.025, 0.003, M.yellow);
      }
    }
    L('Square lattice mast: 40 x 40 x 4 angles, 4.5 m', [-0.35, 3.9, -0.2]);
    // one wall tie to the slab edge beam
    const ty = F1 - 0.3;
    B.box(root3, 0.012, 0.22, 0.36, M.steel, XE - 0.006, ty, -0.25);
    [[-0.07, -0.13], [0.07, -0.13], [-0.07, -0.37], [0.07, -0.37]].forEach(([dy, z]) => B.bolt(root3, XE - 0.016, ty + dy, z, 'x', 0.014));
    B.angle(root3, 'x', R, XE - 0.012, ty + 0.025, -0.07, -1, -1, 0.04, 0.004, M.steel);
    B.bar(root3, [R, ty - 0.03, -D + 0.02], [XE - 0.012, ty - 0.03, -0.4], 0.04, M.steel);
    L('Wall tie to the slab edge', [0.55, 2.45, -0.6]);
    // head
    B.box(root3, 0.48, 0.015, 0.48, M.steel, 0, MT + 0.0075, -0.2);
    const hz0 = REAR_PZ - 0.16, hz1 = FRONT_PZ + 0.16;
    B.box(root3, 0.08, 0.1, hz1 - hz0, M.yellow, 0, MT + 0.065, (hz0 + hz1) / 2);
    B.bar(root3, [0, MT - 0.45, -D], [0, MT + 0.02, hz0 + 0.08], 0.035, M.yellow);
    B.bar(root3, [0, MT - 0.45, 0.02], [0, MT + 0.02, hz1 - 0.08], 0.035, M.yellow);
    const YP = MT + 0.115 + PULLEY_R + 0.01;
    [REAR_PZ, FRONT_PZ].forEach(z => { B.pulley(root3, 0, YP, z, PULLEY_R, 0.03); [-0.03, 0.03].forEach(x => B.box(root3, 0.008, 0.12, 0.16, M.steel, x, MT + 0.15, z)); });
    B.box(root3, 0.05, 0.04, 0.05, M.black, 0.08, MT - 0.05, FRONT_PZ + 0.02);
    B.rod(root3, [0, MT + 0.115, -0.2], [0, MT + 0.4, -0.2], 0.012, M.steel);
    B.put(root3, new THREE.SphereGeometry(0.06, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.beacon, 0, MT + 0.4, -0.2);
    L('Head beam and two pulleys', [0, MT + 0.6, -0.25]);
    const FL = [BY + 0.17, F1];
    FL.forEach(f => { B.box(root3, 0.04, 0.03, 0.035, M.black, -0.25, f + 0.12, 0.02); B.cyl(root3, 0.008, 0.004, M.lens, -0.25, f + 0.12, 0.039, 'z', 12); });
    L('IR landing sensors', [-0.42, 3.2, 0.1]);
    const common = shared(THREE, scene, M, B, root3, MT, YP, labels, L, BY);
    controlBox(B, M, THREE, root3, -1.05, 0.95);
    B.ropeLine(root3, [[-1.05, 1.04, 0.92], [-1.05, 0.02, 0.92], [-1.05, 0.02, 0.6], [-0.75, BY + 0.012, 0.5], [-0.75, BY + 0.012, -1.05], [0.42, BY + 0.012, -1.05], [0.42, BY + 0.12, -1.05]], 0.009);
    L('ESP32 control box on a post', [-1.05, 1.7, 1.0]);
    return Object.assign(common, { root: root3, floors: FL, names: ['Ground', 'Floor 1'], mastTop: MT,
      views: {
        overview: { p: [-4.6, 3.9, 8.0], t: [0.7, 2.1, 0.0] },
        winch: { p: [-1.5, 1.3, -2.5], t: [0.15, 0.45, -0.9] },
        platform: { p: [-0.1, 1.75, 2.9], t: [0.05, 0.7, 0.3] },
        base: { p: [1.6, 1.0, 2.0], t: [0, 0.25, -0.2] },
        head: { p: [-1.6, 5.6, 1.5], t: [0, 4.75, -0.15] },
        control: { p: [-2.1, 1.75, 2.6], t: [-0.8, 1.15, 0.6] }
      } });
  }

  // winch, rope, platform: identical in both designs
  function shared(THREE, scene, M, B, root3, MT, YP, labels, L, baseY) {
    baseY = baseY || 0;
    const w = winch(B, M, THREE, root3); w.group.position.set(0, baseY, DRUM_Z);
    L('Winch: used 1 hp motor + 40:1 worm gearbox (self-locking)', [0.45, baseY + 0.62, DRUM_Z - 0.35]);
    L('Drum with ratchet, pawl and encoder disc', [-0.25, baseY + 0.62, DRUM_Z + 0.1]);
    const p = platform(B, M, THREE, root3);
    L('Platform 0.8 x 0.6 m: mesh guards, gate, load cells under floor', [-0.45, 1.2, 0.72], p.group);
    L('Guide rollers on the rail flanges, safety dogs below', [-0.32, 0.5, 0.05], p.group);
    // fixed rope: drum up to the rear pulley, over the head to the front pulley
    const ex = [0, baseY + SHAFT_H, DRUM_Z + DRUM_R];
    const arc = (cz, a0, a1) => { const pts = []; for (let i = 0; i <= 6; i++) { const a = a0 + (a1 - a0) * i / 6; pts.push([0, YP + Math.sin(a) * PULLEY_R, cz + Math.cos(a) * PULLEY_R]); } return pts; };
    B.ropeLine(root3, [ex, [0, YP, REAR_PZ - PULLEY_R]].concat(arc(REAR_PZ, Math.PI, Math.PI / 2)).concat(arc(FRONT_PZ, Math.PI / 2, 0)), 0.003);
    L('6 mm wire rope over two pulleys', [0.05, MT * 0.55, DRUM_Z + 0.05]);
    // the moving part of the rope is a unit cylinder, scaled each frame
    const drop = B.put(root3, new THREE.CylinderGeometry(0.003, 0.003, 1, 6), M.rope);
    const api = { labels, platform: p.group, drum: w.drum, load: 0 };
    api.setPlatformY = (y) => {
      const prev = p.group.position.y; p.group.position.set(0, y, 0);
      const top = YP, bot = y + 1.32 + 0.025, L2 = Math.max(0.01, top - bot);
      drop.scale.set(1, L2, 1); drop.position.set(0, bot + L2 / 2, PZ);
      w.drum.rotation.x -= (y - prev) / DRUM_R;
    };
    api.setLoad = (kg) => { api.load = kg; setLoad(B, M, p.load, kg); };
    return api;
  }

  root.HoistModels = {
    version: '1.0.0',
    variants: {
      A: { title: 'Building-mounted multi-storey hoist', short: 'Multi-storey, building-mounted', payload: 100, lift: 9 },
      B: { title: 'Single-storey smart prototype on its own base', short: 'Single-storey prototype', payload: 100, lift: 3 }
    },
    stage,
    build(THREE, scene, variant) {
      const M = materials(THREE), B = Builder(THREE, M);
      const m = variant === 'B' ? buildB(THREE, scene, M, B) : buildA(THREE, scene, M, B);
      m.setPlatformY(m.floors[0]); m.setLoad(100);
      return m;
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
