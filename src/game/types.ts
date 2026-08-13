export type Axis = 'x' | 'z';

export interface Slab {
  x: number;
  z: number;
  width: number;
  depth: number;
  hue: number;
}

export interface Leftover {
  slab: Slab;
  y: number;
  vy: number;
  life: number;
}

export interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  hue: number;
}

export type GameStatus = 'menu' | 'playing' | 'over';

export type PlaceKind = 'miss' | 'perfect' | 'placed';

export interface PlaceResult {
  kind: PlaceKind;
  next?: Slab;
  leftover?: Slab;
  combo: number;
  scoreDelta: number;
}
