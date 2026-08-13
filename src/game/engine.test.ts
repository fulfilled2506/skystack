import { describe, expect, it } from 'vitest';
import { MIN_OVERLAP, PERFECT_THRESHOLD, speedForHeight } from './constants';
import { StackGame, overlapRange, placeOnAxis } from './engine';
import type { Slab } from './types';

function slab(partial: Partial<Slab> = {}): Slab {
  return {
    x: -0.5,
    z: -0.5,
    width: 1,
    depth: 1,
    hue: 200,
    ...partial,
  };
}

describe('overlapRange', () => {
  it('returns positive overlap for intersecting ranges', () => {
    expect(overlapRange(0, 1, 0.25, 1.25).size).toBeCloseTo(0.75);
  });

  it('returns non-positive overlap when ranges miss', () => {
    expect(overlapRange(0, 1, 1.1, 2).size).toBeLessThan(0);
  });
});

describe('placeOnAxis', () => {
  it('snaps a near-perfect drop and grows combo', () => {
    const prev = slab();
    const curr = slab({ x: -0.5 + PERFECT_THRESHOLD * 0.4, hue: 40 });
    const result = placeOnAxis(prev, curr, 'x', 2);
    expect(result.kind).toBe('perfect');
    expect(result.next?.x).toBe(prev.x);
    expect(result.next?.width).toBe(prev.width);
    expect(result.next?.hue).toBe(40);
    expect(result.combo).toBe(3);
    expect(result.scoreDelta).toBe(4);
  });

  it('cuts overhang and resets combo', () => {
    const prev = slab();
    const curr = slab({ x: -0.2 });
    const result = placeOnAxis(prev, curr, 'x', 4);
    expect(result.kind).toBe('placed');
    expect(result.combo).toBe(0);
    expect(result.scoreDelta).toBe(1);
    expect(result.next?.width).toBeCloseTo(0.7);
    expect(result.next?.x).toBeCloseTo(-0.2);
    expect(result.leftover?.width).toBeCloseTo(0.3);
  });

  it('cuts z-axis overhang', () => {
    const prev = slab();
    const curr = slab({ z: -0.15 });
    const result = placeOnAxis(prev, curr, 'z', 0);
    expect(result.kind).toBe('placed');
    expect(result.next?.depth).toBeCloseTo(0.65);
    expect(result.leftover?.depth).toBeCloseTo(0.35);
  });

  it('misses when overlap is below the playable minimum', () => {
    const prev = slab();
    const curr = slab({ x: 0.5 + MIN_OVERLAP });
    const result = placeOnAxis(prev, curr, 'x', 1);
    expect(result.kind).toBe('miss');
    expect(result.scoreDelta).toBe(0);
  });
});

describe('speedForHeight', () => {
  it('increases with height and caps', () => {
    expect(speedForHeight(20)).toBeGreaterThan(speedForHeight(2));
    expect(speedForHeight(999)).toBeLessThanOrEqual(4.15);
  });
});

describe('StackGame', () => {
  it('starts a fresh run on start()', () => {
    const game = new StackGame();
    game.start();
    expect(game.status).toBe('playing');
    expect(game.score).toBe(0);
    expect(game.slabs).toHaveLength(1);
  });

  it('places a slab on tap when aligned', () => {
    const game = new StackGame();
    game.start();
    game.offset = 0;
    const result = game.tap();
    expect(result?.kind).toBe('perfect');
    expect(game.score).toBeGreaterThan(0);
    expect(game.slabs).toHaveLength(2);
    expect(game.axis).toBe('z');
  });

  it('ends the run on a complete miss', () => {
    const game = new StackGame();
    game.start();
    game.offset = 1.4;
    const result = game.tap();
    expect(result?.kind).toBe('miss');
    expect(game.status).toBe('over');
  });

  it('advances the moving slab over time', () => {
    const game = new StackGame();
    game.start();
    const before = game.offset;
    game.update(0.05);
    expect(game.offset).not.toBe(before);
  });
});
