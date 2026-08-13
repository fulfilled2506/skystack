import { ISO_TILE, SLAB_HEIGHT } from './constants';

export interface Point {
  x: number;
  y: number;
}

export function project(x: number, y: number, z: number, tile = ISO_TILE): Point {
  return {
    x: (x - z) * tile,
    y: (x + z) * tile * 0.5 - y * tile,
  };
}

export function toPoints(points: Point[]): string {
  return points.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}

export function slabFaces(
  x: number,
  y: number,
  z: number,
  width: number,
  depth: number,
  height = SLAB_HEIGHT,
  tile = ISO_TILE,
) {
  const p = (ix: number, iy: number, iz: number) => project(ix, iy, iz, tile);
  const x1 = x + width;
  const z1 = z + depth;
  const y1 = y + height;

  return {
    top: toPoints([p(x, y1, z), p(x1, y1, z), p(x1, y1, z1), p(x, y1, z1)]),
    right: toPoints([p(x1, y1, z), p(x1, y0(y), z), p(x1, y0(y), z1), p(x1, y1, z1)]),
    left: toPoints([p(x, y1, z1), p(x1, y1, z1), p(x1, y0(y), z1), p(x, y0(y), z1)]),
  };
}

function y0(y: number): number {
  return y;
}

export function worldCenter(x: number, z: number, width: number, depth: number): Point {
  return project(x + width / 2, 0, z + depth / 2);
}
