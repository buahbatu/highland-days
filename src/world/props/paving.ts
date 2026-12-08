import { type BufferGeometry, Color, ExtrudeGeometry, Float32BufferAttribute, Mesh, MeshStandardMaterial, Shape, Vector2 } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PAVING, type PavingPattern } from '../../config/world';

export interface Block {
  outline: Vector2[];
  shade: number;
  lift: number;
}

const hash = (x: number, y: number): number => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const inside = (outline: Vector2[], w: number, d: number): boolean =>
  outline.every((p) => p.x >= -1e-6 && p.y >= -1e-6 && p.x <= w + 1e-6 && p.y <= d + 1e-6);

function brickBlocks(w: number, d: number): Vector2[][] {
  const { length, width } = PAVING.brick;
  const out: Vector2[][] = [];
  for (let row = 0; row * width < d; row++) {
    const shift = row % 2 === 0 ? 0 : -length / 2;
    for (let x = shift; x < w; x += length) {
      const x0 = Math.max(0, x);
      const x1 = Math.min(w, x + length);
      const y0 = row * width;
      const y1 = Math.min(d, y0 + width);
      if (x1 - x0 < 0.02 || y1 - y0 < 0.02) continue;
      out.push([new Vector2(x0, y0), new Vector2(x1, y0), new Vector2(x1, y1), new Vector2(x0, y1)]);
    }
  }
  return out;
}

function bishopBlocks(w: number, d: number): Vector2[][] {
  const { width, height, shoulder } = PAVING.bishop;
  const pair = height + shoulder;
  const out: Vector2[][] = [];
  for (let y = 0; y < d; y += pair) {
    for (let x = 0; x < w; x += width) {
      out.push([
        new Vector2(x, y),
        new Vector2(x + width, y),
        new Vector2(x + width, y + shoulder),
        new Vector2(x + width / 2, y + height),
        new Vector2(x, y + shoulder),
      ]);
    }
    for (let x = -width / 2; x < w; x += width) {
      out.push([
        new Vector2(x + width / 2, y + shoulder),
        new Vector2(x + width, y + height),
        new Vector2(x + width, y + pair),
        new Vector2(x, y + pair),
        new Vector2(x, y + height),
      ]);
    }
  }
  return out.filter((o) => inside(o, w, d));
}

export function pavingBlocks(pattern: PavingPattern, w: number, d: number): Block[] {
  const outlines = pattern === 'brick' ? brickBlocks(w, d) : bishopBlocks(w, d);
  return outlines.map((outline) => {
    const c = outline.reduce((a, p) => a.add(p), new Vector2()).multiplyScalar(1 / outline.length);
    return { outline, shade: hash(c.x, c.y), lift: hash(c.y, c.x) };
  });
}

function shrink(outline: Vector2[], by: number): Vector2[] {
  const c = outline.reduce((a, p) => a.add(p), new Vector2()).multiplyScalar(1 / outline.length);
  return outline.map((p) => {
    const v = p.clone().sub(c);
    const len = v.length();
    return len > by ? c.clone().add(v.multiplyScalar((len - by) / len)) : c.clone();
  });
}

export function pavingMesh(pattern: PavingPattern, w: number, d: number): Mesh {
  const { gap, depth, bevel, tint, shade, lift } = PAVING;
  const base = new Color(tint);
  const parts: BufferGeometry[] = [];
  for (const block of pavingBlocks(pattern, w, d)) {
    const outline = shrink(block.outline, gap / 2 + bevel);
    const geometry = new ExtrudeGeometry(new Shape(outline), {
      depth: depth - bevel,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 2,
      curveSegments: 1,
    });
    geometry.rotateX(Math.PI / 2);
    geometry.translate(0, depth + (block.lift - 0.5) * lift, 0);
    const color = base.clone().multiplyScalar(1 - shade / 2 + block.shade * shade);
    const count = geometry.getAttribute('position').count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) colors.set([color.r, color.g, color.b], i * 3);
    geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
    geometry.deleteAttribute('uv');
    parts.push(geometry);
  }
  const merged = mergeGeometries(parts);
  for (const part of parts) part.dispose();
  merged.computeVertexNormals();
  const mesh = new Mesh(merged, new MeshStandardMaterial({ vertexColors: true, roughness: PAVING.roughness, metalness: 0 }));
  mesh.name = `paving-${pattern}`;
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}
