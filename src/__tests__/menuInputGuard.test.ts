import { describe, expect, it } from 'vitest';
import { PointerMotionGuard } from '../menuInputGuard';

const move = (x: number, y: number, extra: Record<string, unknown> = {}) => ({
  clientX: x,
  clientY: y,
  pointerId: 1,
  pointerType: 'mouse',
  ...extra,
});

describe('PointerMotionGuard', () => {
  it('rejects same-coordinate synthetic moves after a real sample', () => {
    const guard = new PointerMotionGuard();
    expect(guard.handleMove(move(100, 100))).toBe(false); // baseline
    expect(guard.handleMove(move(100, 100))).toBe(false);
    expect(guard.handleMove(move(100, 100, { movementX: 4, movementY: 2 }))).toBe(false);
  });

  it('accepts any genuine coordinate delta, including within-row 1px', () => {
    const guard = new PointerMotionGuard();
    guard.handleMove(move(100, 100));
    expect(guard.handleMove(move(101, 100))).toBe(true);
    expect(guard.handleMove(move(101, 100))).toBe(false);
    expect(guard.handleMove(move(101, 102))).toBe(true);
  });

  it('uses a cached decision for the native event consumed by a row', () => {
    const guard = new PointerMotionGuard();
    guard.handleMove(move(50, 50));
    const event = move(50, 50);
    expect(guard.handleMove(event)).toBe(false);
    expect(guard.acceptsMove(event)).toBe(false);
    const moved = move(51, 50);
    expect(guard.handleMove(moved)).toBe(true);
    expect(guard.acceptsMove(moved)).toBe(true);
  });

  it('tracks pointerdown as a deliberate baseline and keeps stationary moves rejected', () => {
    const guard = new PointerMotionGuard();
    guard.handleMove(move(10, 10));
    guard.handleDown(move(200, 200));
    expect(guard.handleMove(move(200, 200))).toBe(false);
    expect(guard.handleMove(move(201, 200))).toBe(true);
  });

  it('seeds from a trigger/context press point', () => {
    const guard = new PointerMotionGuard();
    guard.seedAt({ x: 80, y: 40 });
    expect(guard.handleMove(move(80, 40))).toBe(false);
    expect(guard.handleMove(move(80, 41))).toBe(true);
  });

  it('rejects an unknown first same-coordinate move but accepts one-step reported motion', () => {
    const still = new PointerMotionGuard();
    expect(still.handleMove(move(10, 10))).toBe(false);
    expect(still.handleMove(move(11, 10))).toBe(true);

    const moving = new PointerMotionGuard();
    expect(moving.handleMove(move(10, 10, { movementX: 3, movementY: 0 }))).toBe(true);
  });

  it('never treats touch moves as hover and works for pen', () => {
    const guard = new PointerMotionGuard();
    expect(guard.handleMove(move(10, 10, { pointerType: 'touch' }))).toBe(false);
    expect(guard.handleMove(move(20, 20, { pointerType: 'touch' }))).toBe(false);
    expect(guard.handleMove(move(30, 30, { pointerType: 'pen', pointerId: 2 }))).toBe(false); // baseline
    expect(guard.handleMove(move(31, 30, { pointerType: 'pen', pointerId: 2 }))).toBe(true);
  });

  it('isolates pointer ids and forgets cancelled baselines', () => {
    const guard = new PointerMotionGuard();
    guard.handleMove(move(10, 10));
    guard.handleMove(move(10, 10, { pointerId: 2 }));
    expect(guard.handleMove(move(11, 10, { pointerId: 2 }))).toBe(true);
    guard.handleCancel(move(10, 10, { pointerId: 2 }));
    expect(guard.handleMove(move(10, 10, { pointerId: 2 }))).toBe(false);
    expect(guard.handleMove(move(12, 10))).toBe(true);
  });
});
