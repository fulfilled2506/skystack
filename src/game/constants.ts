export const INITIAL_SIZE = 1;
export const SLAB_HEIGHT = 0.22;
export const TRAVEL = 1.42;
export const PERFECT_THRESHOLD = 0.04;
export const MIN_OVERLAP = 0.025;
export const BASE_SPEED = 1.55;
export const SPEED_GAIN = 0.048;
export const MAX_SPEED = 4.15;
export const GRAVITY = 11;
export const CAMERA_FOLLOW = 7;
export const ISO_TILE = 78;
export const MAX_VISIBLE_SLABS = 28;
export const PEDESTAL_SCALE = 1.18;

export function speedForHeight(height: number): number {
  return Math.min(MAX_SPEED, BASE_SPEED + Math.max(0, height - 1) * SPEED_GAIN);
}

export function snap(n: number): number {
  return Math.round(n * 10000) / 10000;
}
