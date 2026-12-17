import * as T from 'three';

// Two temporary work settings share the field camera. They are small groups
// whose opacity follows scroll progress, so reversing scroll reverses the set.
export function makeToolScenes() {
  const house = new T.Group();
  house.position.x = 2.5;
  const yard = new T.Group();
  const white = new T.MeshStandardMaterial({ color: 0xdedfd4, roughness: .8, transparent: true });
  const vine = new T.MeshStandardMaterial({ color: 0x285f20, roughness: .9, side: T.DoubleSide, transparent: true });
  const tomato = new T.MeshStandardMaterial({ color: 0xd52c18, roughness: .46, transparent: true });
  const yellow = new T.MeshBasicMaterial({ color: 0xd8a429, transparent: true, depthWrite: false });
  const grid = new T.MeshBasicMaterial({ color: 0x6e685e, transparent: true, depthWrite: false });
  const rod = (parent, a, b, radius, material) => {
    const d = new T.Vector3().subVectors(b, a);
    const mesh = new T.Mesh(new T.CylinderGeometry(radius, radius, d.length(), 6), material);
    mesh.position.copy(a).addScaledVector(d, .5);
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    parent.add(mesh);
  };
  // The vine wall sits behind the robot, as in the reference polyhouse shot.
  for (const z of [-3.0, -4.1]) {
    rod(house, new T.Vector3(-7, 1.38, z), new T.Vector3(7, 1.38, z), .045, white);
    for (let x = -6.8; x <= 6.8; x += .68) {
      rod(house, new T.Vector3(x, .13, z), new T.Vector3(x, 1.38, z), .012, white);
    }
  }
  for (const z of [-5, -2.5, 0]) {
    const points = [];
    for (let i = 0; i <= 16; i++) {
      const x = -7 + 14 * i / 16;
      points.push(new T.Vector3(x, 1.2 + 3.5 * Math.sqrt(Math.max(0, 1 - (x / 7) ** 2)), z));
    }
    house.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points), 32, .025, 5), white));
  }
  const leaves = new T.InstancedMesh(new T.IcosahedronGeometry(.13, 0), vine, 780);
  const fruit = new T.InstancedMesh(new T.SphereGeometry(.045, 6, 5), tomato, 190);
  const matrix = new T.Matrix4();
  for (let i = 0; i < leaves.count; i++) {
    const x = (i % 78 - 39) * .18;
    const row = Math.floor(i / 78);
    const z = -3.0 - (row % 2) * 1.1 + Math.sin(i * 17.3) * .12;
    const y = 1.58 + Math.floor(row / 2) * .135 + Math.sin(i * 13.1) * .08;
    matrix.makeScale(.65 + (i % 3) * .18, .35, 1.1).setPosition(x, y, z);
    leaves.setMatrixAt(i, matrix);
  }
  for (let i = 0; i < fruit.count; i++) {
    const x = (i % 38 - 19) * .36 + Math.sin(i * 9.7) * .06;
    const z = -3.0 - (Math.floor(i / 38) % 2) * 1.1;
    const y = 1.28 + Math.floor(i / 76) * .18 + Math.sin(i * 4.1) * .07;
    matrix.makeTranslation(x, y, z);
    fruit.setMatrixAt(i, matrix);
  }
  house.add(leaves, fruit);
  // Thin yard markings hover just over the field's existing paving shader.
  for (let x = -18; x <= 18; x += 4) {
    const material = Math.abs(x) === 2 ? yellow : grid;
    rod(yard, new T.Vector3(x, .035, -30), new T.Vector3(x, .035, 30), material === yellow ? .018 : .007, material);
  }
  for (let z = -30; z <= 30; z += 5) {
    rod(yard, new T.Vector3(-25, .036, z), new T.Vector3(25, .036, z), .008, grid);
  }
  const set = (group, materials, amount) => {
    group.visible = amount > .005;
    for (const material of materials) material.opacity = amount;
  };
  return { house, yard, update(polyhouse, paving) {
    set(house, [white, vine, tomato], polyhouse);
    set(yard, [yellow, grid], paving);
  } };
}
