// Merges static meshes that share a look into one mesh per material (adapted from the Ameer Gift museum),
// so the main pass and the shadow pass issue a few draw calls instead of one per wall, pole or roof ring.
import * as THREE from "three";
import { mergeGeometries } from "three/addons";

// Materials that look the same are merged even when they are separate instances (hall.js makes a
// new material per call). Textured materials only merge with the very same instance.
function matKey(m) {
  if (m.map || m.normalMap || m.roughnessMap || m.alphaMap || m.emissiveMap || m.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) return m.uuid;
  const c = v => (v && v.isColor ? v.getHexString() : "");
  return [m.type, c(m.color), c(m.emissive), m.emissiveIntensity, m.roughness, m.metalness, m.opacity, m.transparent, m.depthWrite, m.side, m.blending, m.toneMapped, m.envMapIntensity, m.flatShading, m.vertexColors].join("|");
}

function geoKey(g) {
  return (g.index ? "i" : "n") + Object.keys(g.attributes).sort().map(k => k + g.attributes[k].itemSize).join(",");
}

/**
 * @param {THREE.Object3D} root  static scene root (transforms must not change afterwards)
 * @param {THREE.Object3D[]} keep objects (and their children) that stay separate: raycast targets,
 *   meshes whose texture or material changes later
 * @returns {{ before: number, after: number }}
 */
export function mergeStatic(root, keep = []) {
  const skip = new Set();
  keep.filter(Boolean).forEach(k => k.traverse(o => skip.add(o)));
  root.updateMatrixWorld(true);
  const toLocal = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const groups = new Map();
  let before = 0;
  root.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || skip.has(o) || Array.isArray(o.material)) return;
    before++;
    let vis = true; for (let p = o; p && p !== root; p = p.parent) if (!p.visible) vis = false;
    const g = o.geometry;
    if (!vis || o.renderOrder || g.morphAttributes?.position || o.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) return;
    const key = [matKey(o.material), geoKey(g), o.castShadow, o.receiveShadow].join("#");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(o);
  });
  let after = before;
  const m = new THREE.Matrix4();
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const geos = list.map(o => { const c = o.geometry.clone(); c.clearGroups(); return c.applyMatrix4(m.multiplyMatrices(toLocal, o.matrixWorld)); });
    const merged = mergeGeometries(geos, false);
    geos.forEach(g => g.dispose());
    if (!merged) continue;
    const first = list[0];
    const mesh = new THREE.Mesh(merged, first.material);
    mesh.castShadow = first.castShadow; mesh.receiveShadow = first.receiveShadow;
    mesh.matrixAutoUpdate = false; mesh.name = "merged";
    root.add(mesh);
    list.forEach(o => o.removeFromParent()); // runs before the first render: nothing is on the GPU yet
    after -= list.length - 1;
  }
  // drop groups left empty by the merge
  const empty = []; root.traverse(o => { if (o !== root && !o.isMesh && !o.isLight && o.type === "Group" && o.children.length === 0) empty.push(o); });
  empty.forEach(o => o.removeFromParent());
  return { before, after };
}
