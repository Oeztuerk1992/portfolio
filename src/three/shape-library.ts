import type { ShapeName } from "../types/types";

/**
 * Builds the point clouds the particles fly into.
 * Every shape returns exactly `count` points as [x, y, z, x, y, z, ...].
 * All shapes fit into a ball with a radius of about 2.
 */

/** One point in 3D space. */
type Point = [number, number, number];

/**
 * Random numbers that are the same on every visit (seeded).
 * So every shape always looks the same.
 * @param seed - Start value.
 */
function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Current random source. Every shape gets a fresh one in createShape(). */
let random = createRandom(1992);

/**
 * @param amount - Maximum distance from 0.
 * @returns A random number between -amount and +amount.
 */
function jitter(amount: number): number {
  return (random() - 0.5) * 2 * amount;
}

/**
 * Turns a list of points into the flat array that Three.js needs.
 * @param points - The points.
 */
function toArray(points: Point[]): Float32Array {
  const array = new Float32Array(points.length * 3);
  points.forEach((point, index) => {
    array[index * 3] = point[0];
    array[index * 3 + 1] = point[1];
    array[index * 3 + 2] = point[2];
  });
  return array;
}

/**
 * Turns a point around the x axis and the y axis.
 * @param point - The point.
 * @param angleX - Angle around x in radians.
 * @param angleY - Angle around y in radians.
 */
function rotate(point: Point, angleX: number, angleY: number): Point {
  const [x, y, z] = point;
  const y1 = y * Math.cos(angleX) - z * Math.sin(angleX);
  const z1 = y * Math.sin(angleX) + z * Math.cos(angleX);
  const x2 = x * Math.cos(angleY) + z1 * Math.sin(angleY);
  const z2 = -x * Math.sin(angleY) + z1 * Math.cos(angleY);
  return [x2, y1, z2];
}

/**
 * @returns A random point on the outline of a rectangle.
 */
function pointOnRectangle(centerX: number, centerY: number, width: number, height: number): Point {
  const perimeter = 2 * (width + height);
  let distance = random() * perimeter;
  let x = centerX - width / 2;
  let y = centerY - height / 2;
  if (distance < width) {
    x += distance;
  } else if ((distance -= width) < height) {
    x += width;
    y += distance;
  } else if ((distance -= height) < width) {
    x += width - distance;
    y += height;
  } else {
    y += height - (distance - width);
  }
  return [x, y, jitter(0.04)];
}

/**
 * @returns A random point on a sphere surface.
 */
function pointOnSphere(radius: number): Point {
  const theta = random() * Math.PI * 2;
  const cosPhi = random() * 2 - 1;
  const sinPhi = Math.sqrt(1 - cosPhi * cosPhi);
  return [radius * sinPhi * Math.cos(theta), radius * cosPhi, radius * sinPhi * Math.sin(theta)];
}

/** Hero: a cloudy energy ball. */
function createSphere(count: number): Point[] {
  const points: Point[] = [];
  for (let index = 0; index < count; index++) {
    const [x, y, z] = pointOnSphere(1);
    const wave = 0.18 * Math.sin(3 * x + 2 * y) * Math.cos(4 * z);
    const isInside = random() < 0.18;
    const radius = isInside ? random() * 1.5 : 1.75 + wave + jitter(0.06);
    points.push([x * radius, y * radius, z * radius]);
  }
  return points;
}

/** About me: a double helix, like the steps of my way into coding. */
function createHelix(count: number): Point[] {
  const points: Point[] = [];
  for (let index = 0; index < count; index++) {
    const height = random() * 4.4 - 2.2;
    const angle = height * 2.6;
    const isRung = random() < 0.25;
    if (isRung) {
      const step = Math.round(height * 4) / 4;
      const stepAngle = step * 2.6;
      const share = random() * 2 - 1;
      points.push([Math.cos(stepAngle) * share, step, Math.sin(stepAngle) * share]);
    } else {
      const side = random() < 0.5 ? 0 : Math.PI;
      points.push([Math.cos(angle + side) + jitter(0.08), height + jitter(0.03), Math.sin(angle + side) + jitter(0.08)]);
    }
  }
  return points.map((point) => rotate(point, 0, 0.3));
}

/** Skills: a spiral galaxy with three arms. */
function createGalaxy(count: number): Point[] {
  const points: Point[] = [];
  for (let index = 0; index < count; index++) {
    const radius = Math.pow(random(), 1.4) * 2.6;
    const arm = Math.floor(random() * 3);
    const angle = (arm * Math.PI * 2) / 3 + radius * 2.1;
    const spread = 0.12 + radius * 0.12;
    const point: Point = [Math.cos(angle) * radius + jitter(spread), jitter(0.08 + 0.1 / (radius + 0.3)), Math.sin(angle) * radius + jitter(spread)];
    points.push(rotate(point, 0.55, 0));
  }
  return points;
}

/** Join: a kanban board with three columns and cards. */
function createBoard(count: number): Point[] {
  const points: Point[] = [];
  const columnsX = [-1.3, 0, 1.3];
  const cardsPerColumn = [3, 2, 1];
  for (let index = 0; index < count; index++) {
    const column = Math.floor(random() * 3);
    const centerX = columnsX[column];
    const isHeader = random() < 0.15;
    if (isHeader) {
      points.push(pointOnRectangle(centerX, 1.55, 1.1, 0.22));
      continue;
    }
    const card = Math.floor(random() * cardsPerColumn[column]);
    const centerY = 0.95 - card * 0.85;
    if (random() < 0.7) {
      points.push(pointOnRectangle(centerX, centerY, 1.1, 0.65));
    } else {
      points.push([centerX + jitter(0.45), centerY + 0.12 - Math.floor(random() * 3) * 0.12, jitter(0.02)]);
    }
  }
  return points.map((point) => rotate(point, -0.15, -0.35));
}

/** Sharkie: a fish with body, tail, fins and eyes. */
function createFish(count: number): Point[] {
  const points: Point[] = [];
  for (let index = 0; index < count; index++) {
    const part = random();
    if (part < 0.64) {
      const [x, y, z] = pointOnSphere(1);
      const taper = 1 - 0.4 * Math.max(0, -x);
      points.push([x * 1.55, y * 0.85 * taper, z * 0.6 * taper]);
    } else if (part < 0.8) {
      const spread = random();
      const tip = random() < 0.5 ? 1 : -1;
      points.push([-1.45 - spread * 0.9, tip * spread * 0.85 * random(), jitter(0.04)]);
    } else if (part < 0.88) {
      const along = random();
      points.push([0.3 - along * 0.9, 0.8 + (1 - along) * 0.45 * random(), jitter(0.03)]);
    } else if (part < 0.94) {
      const side = random() < 0.5 ? 0.45 : -0.45;
      points.push([0.2 + jitter(0.25), -0.45 - random() * 0.3, side + jitter(0.05)]);
    } else {
      const side = random() < 0.5 ? 0.5 : -0.5;
      const [x, y, z] = pointOnSphere(0.11 * random());
      points.push([0.95 + x, 0.22 + y, side + z]);
    }
  }
  return points.map((point) => rotate([point[0] * 0.85, point[1] * 0.85, point[2] * 0.85], 0.1, -0.5));
}

/** Order app: a burger with bun, lettuce, cheese and patty. Layers have small gaps. */
function createBurger(count: number): Point[] {
  const points: Point[] = [];
  for (let index = 0; index < count; index++) {
    const part = random();
    const angle = random() * Math.PI * 2;
    if (part < 0.32) {
      const [x, y, z] = pointOnSphere(1);
      points.push([x * 1.5, 0.75 + Math.abs(y) * 0.95, z * 1.5]);
    } else if (part < 0.34) {
      const [x, y, z] = pointOnSphere(1);
      const seed: Point = [x * 1.2, 0.75 + Math.abs(y) * 1.0, z * 1.2];
      points.push(seed[1] > 1.3 ? seed : [seed[0] * 0.6, 1.62, seed[2] * 0.6]);
    } else if (part < 0.46) {
      const radius = 1.65 + jitter(0.08);
      points.push([Math.cos(angle) * radius, 0.48 + 0.1 * Math.sin(angle * 9), Math.sin(angle) * radius]);
    } else if (part < 0.56) {
      const x = jitter(1.55);
      const z = jitter(1.55);
      const droop = Math.max(Math.abs(x), Math.abs(z)) > 1.3 ? -0.14 : 0;
      points.push([x, 0.22 + droop, z]);
    } else if (part < 0.78) {
      const isEdge = random() < 0.55;
      const radius = isEdge ? 1.6 : random() * 1.6;
      const height = isEdge ? jitter(0.16) : (random() < 0.5 ? 0.16 : -0.16);
      points.push([Math.cos(angle) * radius, -0.12 + height, Math.sin(angle) * radius]);
    } else {
      const isEdge = random() < 0.5;
      const radius = isEdge ? 1.5 : random() * 1.5;
      const height = isEdge ? jitter(0.2) : (random() < 0.5 ? 0.2 : -0.2);
      points.push([Math.cos(angle) * radius, -0.72 + height, Math.sin(angle) * radius]);
    }
  }
  return points.map((point) => rotate([point[0] * 0.9, point[1] * 0.9 - 0.2, point[2] * 0.9], 0.22, 0));
}

/** One line of the lightning tree. */
interface Branch {
  start: Point;
  end: Point;
  weight: number;
}

/**
 * Grows a branch and its children (recursion).
 * @param branches - List that collects all branches.
 * @param start - Start point.
 * @param direction - Growing direction.
 * @param length - Length of this branch.
 * @param depth - How many levels may still follow.
 */
function growBranch(branches: Branch[], start: Point, direction: Point, length: number, depth: number): void {
  const end: Point = [start[0] + direction[0] * length, start[1] + direction[1] * length, start[2] + direction[2] * length];
  branches.push({ start, end, weight: depth + 1 });
  if (depth === 0) {
    return;
  }
  const children = random() < 0.5 ? 3 : 2;
  const startAngle = random() * Math.PI * 2;
  for (let child = 0; child < children; child++) {
    // Spread the children evenly around the branch, like the spokes of a wheel.
    const angle = startAngle + (child * Math.PI * 2) / children + jitter(0.4);
    const spread = 0.75 + random() * 0.4;
    const next: Point = [direction[0] + Math.cos(angle) * spread, direction[1] + 0.25, direction[2] + Math.sin(angle) * spread];
    const size = Math.hypot(next[0], next[1], next[2]);
    growBranch(branches, end, [next[0] / size, next[1] / size, next[2] / size], length * 0.75, depth - 1);
  }
}

/** Contact: a glowing lightning tree. */
function createTree(count: number): Point[] {
  const branches: Branch[] = [];
  growBranch(branches, [0, -2.2, 0], [0, 1, 0], 1.0, 7);
  const totalWeight = branches.reduce((sum, branch) => sum + branch.weight, 0);
  const points: Point[] = [];
  branches.forEach((branch) => {
    const amount = Math.round((branch.weight / totalWeight) * count);
    for (let index = 0; index < amount; index++) {
      const share = random();
      const spread = 0.015 * branch.weight;
      points.push([
        branch.start[0] + (branch.end[0] - branch.start[0]) * share + jitter(spread),
        branch.start[1] + (branch.end[1] - branch.start[1]) * share + jitter(spread),
        branch.start[2] + (branch.end[2] - branch.start[2]) * share + jitter(spread)
      ]);
    }
  });
  return points;
}

/** Which function builds which shape. */
const SHAPE_BUILDERS: Record<ShapeName, (count: number) => Point[]> = {
  sphere: createSphere,
  helix: createHelix,
  galaxy: createGalaxy,
  board: createBoard,
  fish: createFish,
  burger: createBurger,
  tree: createTree
};

/**
 * Builds one shape with exactly `count` points.
 * Missing points are copied, extra points are cut off.
 * @param shapeName - Name of the shape.
 * @param count - Number of particles.
 */
export function createShape(shapeName: ShapeName, count: number): Float32Array {
  random = createRandom(1992 + shapeName.length * 97);
  const points = SHAPE_BUILDERS[shapeName](count);
  while (points.length < count) {
    points.push(points[Math.floor(random() * points.length)]);
  }
  return toArray(points.slice(0, count));
}
