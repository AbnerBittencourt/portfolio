export const ARC_PATH = "M-29.28 -65.78 A72 72 0 0 1 29.28 -65.78";

export interface Tick {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  major: boolean;
  near: boolean;
}

const TICK_STEP_DEGREES = 5;
const MAJOR_STEP_DEGREES = 90;
const TICK_OUTER_RADIUS = 84;
const MAJOR_INNER_RADIUS = 80;
const MINOR_INNER_RADIUS = 80;
const NEAR_DEGREES = 48;
const NEAR_REACH = 13;

function round(value: number) {
  return Math.round(value * 100) / 100;
}

function pointAt(degrees: number, radius: number) {
  const radians = (degrees * Math.PI) / 180;
  return {
    x: round(Math.sin(radians) * radius),
    y: round(-Math.cos(radians) * radius),
  };
}

export function tickReach(index: number, angle: number) {
  const degrees = index * TICK_STEP_DEGREES;
  const away = Math.abs(unwrapNear(degrees, angle) - angle);
  const near = away < NEAR_DEGREES;
  const swell = near ? (1 + Math.cos((away / NEAR_DEGREES) * Math.PI)) / 2 : 0;
  return { ...pointAt(degrees, TICK_OUTER_RADIUS + swell * NEAR_REACH), near };
}

export function buildTicks(angle = 0): Tick[] {
  const ticks: Tick[] = [];
  for (let degrees = 0; degrees < 360; degrees += TICK_STEP_DEGREES) {
    const major = degrees % MAJOR_STEP_DEGREES === 0;
    const inner = pointAt(degrees, major ? MAJOR_INNER_RADIUS : MINOR_INNER_RADIUS);
    const outer = tickReach(ticks.length, angle);
    ticks.push({ x1: inner.x, y1: inner.y, x2: outer.x, y2: outer.y, major, near: outer.near });
  }
  return ticks;
}

export interface AngleSample {
  time: number;
  angle: number;
}

export interface SpringState {
  angle: number;
  velocity: number;
}

const FULL_TURN = 360;
const PROJECTION_SECONDS = 0.1;
const MAX_PROJECTION_DEGREES = 120;
const STIFFNESS = 260;
const CRITICAL_DAMPING = 2 * Math.sqrt(STIFFNESS);
const BOUNCY_DAMPING_RATIO = 0.78;
const SETTLE_DISTANCE_DEGREES = 0.05;
const SETTLE_SPEED_DEGREES = 1;

export function stopAngle(index: number, count: number) {
  return (index * FULL_TURN) / count;
}

export function nearestStop(angle: number, count: number) {
  const turn = ((angle % FULL_TURN) + FULL_TURN) % FULL_TURN;
  return Math.round(turn / (FULL_TURN / count)) % count;
}

export function unwrapNear(angle: number, reference: number) {
  return angle + Math.round((reference - angle) / FULL_TURN) * FULL_TURN;
}

export function stopAngleNear(index: number, count: number, around: number) {
  return unwrapNear(stopAngle(index, count), around);
}

export function pointerAngle(dx: number, dy: number) {
  return (Math.atan2(dx, -dy) * 180) / Math.PI;
}

export function releaseVelocity(samples: AngleSample[]) {
  const first = samples[0];
  const last = samples[samples.length - 1];
  if (!first || !last || last.time <= first.time) return 0;
  return ((last.angle - first.angle) / (last.time - first.time)) * 1000;
}

export function releaseTarget(angle: number, velocity: number, count: number) {
  const projection = Math.max(
    -MAX_PROJECTION_DEGREES,
    Math.min(MAX_PROJECTION_DEGREES, velocity * PROJECTION_SECONDS),
  );
  const projected = angle + projection;
  const stop = nearestStop(projected, count);
  return { stop, angle: stopAngleNear(stop, count, projected) };
}

export function stepSpring(
  state: SpringState,
  target: number,
  seconds: number,
  bouncy: boolean,
) {
  const damping = CRITICAL_DAMPING * (bouncy ? BOUNCY_DAMPING_RATIO : 1);
  const force = -STIFFNESS * (state.angle - target) - damping * state.velocity;
  const velocity = state.velocity + force * seconds;
  const angle = state.angle + velocity * seconds;
  const settled =
    Math.abs(angle - target) < SETTLE_DISTANCE_DEGREES &&
    Math.abs(velocity) < SETTLE_SPEED_DEGREES;
  return settled
    ? { angle: target, velocity: 0, settled }
    : { angle, velocity, settled };
}
