export interface Tick {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  major: boolean;
}

const TICK_STEP_DEGREES = 10;
const MAJOR_STEP_DEGREES = 90;
const TICK_OUTER_RADIUS = 84;
const MAJOR_INNER_RADIUS = 80;
const MINOR_INNER_RADIUS = 78;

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

export function buildTicks(): Tick[] {
  const ticks: Tick[] = [];
  for (let degrees = 0; degrees < 360; degrees += TICK_STEP_DEGREES) {
    const major = degrees % MAJOR_STEP_DEGREES === 0;
    const inner = pointAt(degrees, major ? MAJOR_INNER_RADIUS : MINOR_INNER_RADIUS);
    const outer = pointAt(degrees, TICK_OUTER_RADIUS);
    ticks.push({ x1: inner.x, y1: inner.y, x2: outer.x, y2: outer.y, major });
  }
  return ticks;
}
