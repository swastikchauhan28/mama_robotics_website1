// Where Pehelwan Arms is shown at work: a polyhouse for the robotic arms, and a paved yard for the load hauler and sweeper.
import * as T from 'three';

export function places() {
  const std = o => new T.MeshStandardMaterial({ transparent: true, ...o }), line = color => new T.MeshBasicMaterial({ color, transparent: true, depthWrite: false });
  const white = std({ color: 0xdee0e4, roughness: .8 }), hoop = std({ color: 0x454841, roughness: .9 }), leaf = std({ color: 0x285f20, roughness: .9, side: T.DoubleSide }), fruit = std({ color: 0xd52c18, roughness: .46 }), yellow = line(0xd8a429), joint = line(0x6e685e);
  const V = (x, y, z) => new T.Vector3(x, y, z), up = V(0, 1, 0);
  const rod = (g, a, b, r, m) => { const d = b.clone().sub(a), o = new T.Mesh(new T.CylinderGeometry(r, r, d.length(), 6), m); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(up, d.normalize()); g.add(o); };

  const house = new T.Group(); house.position.x = 9.5; house.rotation.y = -.5;
  for (const z of [-3, -4.1]) { rod(house, V(-9.5, 1.38, z), V(9.5, 1.38, z), .045, white); for (let x = -9.3; x <= 9.3; x += .68) rod(house, V(x, .13, z), V(x, 1.38, z), .012, white); } // hanging gutters
  for (const z of [-5, -2.5, 0]) { const p = []; for (let i = 0; i <= 16; i++) { const x = -9.5 + 19 * i / 16; p.push(V(x, 1.2 + 3.5 * Math.sqrt(Math.max(0, 1 - (x / 9.5) ** 2)), z)); } house.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p), 32, .025, 5), hoop)); } // the frame
  { const leaves = new T.InstancedMesh(new T.IcosahedronGeometry(.13, 0), leaf, 1200), fruits = new T.InstancedMesh(new T.SphereGeometry(.045, 6, 5), fruit, 280), m = new T.Matrix4();
    for (let i = 0; i < leaves.count; i++) { const r = Math.floor(i / 100); m.makeScale(.8 + i % 4 * .16, .35 + i % 3 * .08, 1.02 + i % 5 * .06).setPosition((i % 100 - 50) * .19 + Math.sin(i * 17.3) * .05, 1.58 + Math.floor(r / 2) * .17 + Math.sin(i * 13.1) * .13, -3 - r % 2 * 1.1 + Math.sin(i * 11.7) * .22); leaves.setMatrixAt(i, m); }
    for (let i = 0; i < fruits.count; i++) { m.makeTranslation((i % 56 - 28) * .34 + Math.sin(i * 9.7) * .06, 1.28 + Math.floor(i / 112) * .18 + Math.sin(i * 4.1) * .07, -3 - Math.floor(i / 56) % 2 * 1.1); fruits.setMatrixAt(i, m); }
    house.add(leaves, fruits); }

  const yard = new T.Group();
  for (let x = -18; x <= 18; x += 4) { const lane = Math.abs(x) === 2; rod(yard, V(x, .035, -30), V(x, .035, 30), lane ? .018 : .007, lane ? yellow : joint); }
  for (let z = -30; z <= 30; z += 5) rod(yard, V(-25, .036, z), V(25, .036, z), .008, joint);

  const show = (g, mats, a) => { g.visible = a > .005; for (const m of mats) m.opacity = a; };
  return { house, yard, update(h, y) { show(house, [white, hoop, leaf, fruit], h); show(yard, [yellow, joint], y); } };
}
