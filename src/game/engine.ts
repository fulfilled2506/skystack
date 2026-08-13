import {
  BASE_SPEED,
  GRAVITY,
  INITIAL_SIZE,
  MIN_OVERLAP,
  PEDESTAL_SCALE,
  PERFECT_THRESHOLD,
  SLAB_HEIGHT,
  TRAVEL,
  snap,
  speedForHeight,
} from './constants';
import { slabHue } from './colors';
import type { Axis, GameStatus, Leftover, Particle, PlaceKind, PlaceResult, Slab } from './types';

export function overlapRange(a0: number, a1: number, b0: number, b1: number) {
  const start = Math.max(a0, b0);
  const end = Math.min(a1, b1);
  return { start, end, size: end - start };
}

export function placeOnAxis(
  prev: Slab,
  curr: Slab,
  axis: Axis,
  combo: number,
  perfectThreshold = PERFECT_THRESHOLD,
): PlaceResult {
  const prev0 = axis === 'x' ? prev.x : prev.z;
  const prevSize = axis === 'x' ? prev.width : prev.depth;
  const curr0 = axis === 'x' ? curr.x : curr.z;
  const currSize = axis === 'x' ? curr.width : curr.depth;
  const overlap = overlapRange(prev0, prev0 + prevSize, curr0, curr0 + currSize);

  if (overlap.size < MIN_OVERLAP) {
    return { kind: 'miss', combo: 0, scoreDelta: 0 };
  }

  const offset = Math.abs(curr0 - prev0);
  if (offset <= perfectThreshold) {
    const nextCombo = combo + 1;
    const next: Slab = {
      ...prev,
      hue: curr.hue,
    };
    return {
      kind: 'perfect',
      next,
      combo: nextCombo,
      scoreDelta: 1 + nextCombo,
    };
  }

  const leftoverSize = snap(currSize - overlap.size);
  const leftoverStart = curr0 < overlap.start ? curr0 : overlap.end;
  const nextBase = {
    x: axis === 'x' ? snap(overlap.start) : prev.x,
    z: axis === 'z' ? snap(overlap.start) : prev.z,
    width: axis === 'x' ? snap(overlap.size) : prev.width,
    depth: axis === 'z' ? snap(overlap.size) : prev.depth,
    hue: curr.hue,
  };

  const leftover: Slab = {
    x: axis === 'x' ? snap(leftoverStart) : curr.x,
    z: axis === 'z' ? snap(leftoverStart) : curr.z,
    width: axis === 'x' ? leftoverSize : curr.width,
    depth: axis === 'z' ? leftoverSize : curr.depth,
    hue: curr.hue,
  };

  return {
    kind: 'placed',
    next: nextBase,
    leftover,
    combo: 0,
    scoreDelta: 1,
  };
}

function makeBaseSlab(): Slab {
  const size = INITIAL_SIZE;
  return {
    x: -size / 2,
    z: -size / 2,
    width: size,
    depth: size,
    hue: slabHue(0),
  };
}

export function makePedestal(): Slab {
  const size = INITIAL_SIZE * PEDESTAL_SCALE;
  return {
    x: -size / 2,
    z: -size / 2,
    width: size,
    depth: size,
    hue: 265,
  };
}

function burstParticles(slab: Slab, y: number, count: number): Particle[] {
  const cx = slab.x + slab.width / 2;
  const cz = slab.z + slab.depth / 2;
  const out: Particle[] = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const speed = 0.55 + Math.random() * 0.9;
    out.push({
      x: cx,
      y,
      z: cz,
      vx: Math.cos(angle) * speed,
      vz: Math.sin(angle) * speed,
      vy: 0.8 + Math.random() * 1.1,
      life: 0.45 + Math.random() * 0.25,
      maxLife: 0.7,
      hue: slab.hue + (Math.random() * 24 - 12),
    });
  }
  return out;
}

export class StackGame {
  status: GameStatus = 'menu';
  slabs: Slab[] = [makeBaseSlab()];
  leftovers: Leftover[] = [];
  particles: Particle[] = [];
  axis: Axis = 'x';
  offset = -TRAVEL;
  direction = 1;
  speed = BASE_SPEED;
  score = 0;
  combo = 0;
  bestCombo = 0;
  cameraY = 0;
  targetCameraY = 0;
  shake = 0;
  flash: 'perfect' | 'miss' | null = null;
  flashT = 0;
  lastKind: PlaceKind | null = null;

  constructor() {
    this.decorateMenu();
  }

  decorateMenu(): void {
    this.status = 'menu';
    this.slabs = [makeBaseSlab()];
    const offsets = [0.08, -0.06, 0.03, -0.11, 0.05, -0.02, 0.07];
    for (let i = 0; i < offsets.length; i += 1) {
      const prev = this.slabs[this.slabs.length - 1];
      const onX = i % 2 === 0;
      this.slabs.push({
        ...prev,
        x: onX ? prev.x + offsets[i] : prev.x,
        z: onX ? prev.z : prev.z + offsets[i],
        hue: slabHue(i + 1),
      });
    }
    this.leftovers = [];
    this.particles = [];
    this.targetCameraY = (this.slabs.length - 1) * SLAB_HEIGHT;
    this.cameraY = this.targetCameraY;
    this.shake = 0;
    this.flash = null;
    this.score = 0;
    this.combo = 0;
  }

  get height(): number {
    return this.slabs.length;
  }

  get moving(): Slab {
    const prev = this.slabs[this.slabs.length - 1];
    const hue = slabHue(this.slabs.length);
    if (this.axis === 'x') {
      return { ...prev, x: snap(prev.x + this.offset), hue };
    }
    return { ...prev, z: snap(prev.z + this.offset), hue };
  }

  start(): void {
    this.status = 'playing';
    this.slabs = [makeBaseSlab()];
    this.leftovers = [];
    this.particles = [];
    this.axis = 'x';
    this.offset = -TRAVEL;
    this.direction = 1;
    this.speed = BASE_SPEED;
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.cameraY = 0;
    this.targetCameraY = 0;
    this.shake = 0;
    this.flash = null;
    this.flashT = 0;
    this.lastKind = null;
  }

  tap(): PlaceResult | null {
    if (this.status !== 'playing') {
      return null;
    }
    const prev = this.slabs[this.slabs.length - 1];
    const curr = this.moving;
    const result = placeOnAxis(prev, curr, this.axis, this.combo);
    const y = this.slabs.length * SLAB_HEIGHT;
    this.lastKind = result.kind;

    if (result.kind === 'miss') {
      this.status = 'over';
      this.combo = 0;
      this.leftovers.push({ slab: curr, y, vy: 0.4, life: 1.4 });
      this.shake = 10;
      this.flash = 'miss';
      this.flashT = 0.35;
      return result;
    }

    if (!result.next) {
      return result;
    }

    this.slabs.push(result.next);
    this.score += result.scoreDelta;
    this.combo = result.combo;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    this.axis = this.axis === 'x' ? 'z' : 'x';
    this.direction = Math.random() < 0.5 ? 1 : -1;
    this.offset = -this.direction * TRAVEL;
    this.speed = speedForHeight(this.slabs.length);
    this.targetCameraY = (this.slabs.length - 1) * SLAB_HEIGHT;

    if (result.kind === 'perfect') {
      this.particles.push(...burstParticles(result.next, y, 10 + Math.min(8, this.combo)));
      this.flash = 'perfect';
      this.flashT = 0.28;
      this.shake = 3;
    } else if (result.leftover) {
      this.leftovers.push({ slab: result.leftover, y, vy: 0.15, life: 1.1 });
      this.shake = 2;
    }

    return result;
  }

  update(dt: number): void {
    const clipped = Math.min(dt, 0.05);

    if (this.status === 'playing') {
      this.offset += this.direction * this.speed * clipped;
      if (this.offset > TRAVEL) {
        this.offset = TRAVEL;
        this.direction = -1;
      } else if (this.offset < -TRAVEL) {
        this.offset = -TRAVEL;
        this.direction = 1;
      }
    }

    for (const leftover of this.leftovers) {
      leftover.vy += GRAVITY * clipped;
      leftover.y -= leftover.vy * clipped;
      leftover.life -= clipped;
    }
    this.leftovers = this.leftovers.filter((item) => item.life > 0 && item.y > -4);

    for (const particle of this.particles) {
      particle.vy -= 2.8 * clipped;
      particle.x += particle.vx * clipped;
      particle.y += particle.vy * clipped;
      particle.z += particle.vz * clipped;
      particle.life -= clipped;
    }
    this.particles = this.particles.filter((item) => item.life > 0);

    this.cameraY += (this.targetCameraY - this.cameraY) * Math.min(1, clipped * 7);
    this.shake *= Math.max(0, 1 - clipped * 8);
    if (this.flashT > 0) {
      this.flashT -= clipped;
      if (this.flashT <= 0) {
        this.flash = null;
      }
    }
  }
}

export type { PlaceResult, Slab, Leftover, Particle, Axis, GameStatus };
