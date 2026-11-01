/**
 * Per-page compositions for the ASCII hero field.
 * Positions are fractions of the hero box; sizes are fractions of its
 * shorter side (mark) or longer side (blobs). Same palette everywhere —
 * Duka amber burning through a near-black field with cool cream highlights.
 */

type Blob = {
  x: number;
  y: number;
  /** Radius as a fraction of the hero's longer side. */
  r: number;
  color: string;
  /** Drift amplitude, as fractions of width / height. */
  ax: number;
  ay: number;
  speed: number;
  phase: number;
};

type Mark = {
  x: number;
  y: number;
  size: number;
  /** Base rotation (radians) and spin speed (radians/second). */
  tilt: number;
  spin: number;
};

export type AsciiPreset = { blobs: Blob[]; mark: Mark };

const AMBER = "rgba(255,170,0,0.95)";
const EMBER = "rgba(240,96,10,0.9)";
const RUST = "rgba(150,48,6,0.95)";
const CREAM = "rgba(214,208,198,0.75)";

export const ASCII_PRESETS = {
  home: {
    blobs: [
      { x: 0.2, y: 0.3, r: 0.47, color: RUST, ax: 0.08, ay: 0.06, speed: 0.22, phase: 0 },
      { x: 0.55, y: 0.75, r: 0.40, color: EMBER, ax: 0.1, ay: 0.05, speed: 0.3, phase: 1.4 },
      { x: 0.95, y: 0.25, r: 0.43, color: CREAM, ax: 0.05, ay: 0.08, speed: 0.18, phase: 2.2 },
      { x: 0.45, y: 0.2, r: 0.22, color: AMBER, ax: 0.12, ay: 0.06, speed: 0.35, phase: 3.1 },
    ],
    mark: { x: 0.8, y: 0.56, size: 0.92, tilt: 0.2, spin: 0.08 },
  },
  about: {
    blobs: [
      { x: 0.8, y: 0.35, r: 0.50, color: RUST, ax: 0.06, ay: 0.08, speed: 0.2, phase: 0.6 },
      { x: 0.3, y: 0.8, r: 0.38, color: EMBER, ax: 0.08, ay: 0.04, speed: 0.28, phase: 2 },
      { x: 0.05, y: 0.15, r: 0.38, color: CREAM, ax: 0.05, ay: 0.06, speed: 0.16, phase: 1 },
      { x: 0.6, y: 0.55, r: 0.20, color: AMBER, ax: 0.14, ay: 0.08, speed: 0.33, phase: 4 },
    ],
    mark: { x: 0.18, y: 0.62, size: 0.78, tilt: -0.4, spin: -0.07 },
  },
  "how-we-work": {
    blobs: [
      { x: 0.35, y: 0.6, r: 0.53, color: RUST, ax: 0.1, ay: 0.05, speed: 0.19, phase: 1.1 },
      { x: 0.9, y: 0.8, r: 0.38, color: CREAM, ax: 0.04, ay: 0.07, speed: 0.17, phase: 0.2 },
      { x: 0.7, y: 0.2, r: 0.35, color: EMBER, ax: 0.08, ay: 0.06, speed: 0.27, phase: 2.6 },
      { x: 0.2, y: 0.25, r: 0.19, color: AMBER, ax: 0.1, ay: 0.08, speed: 0.36, phase: 5 },
    ],
    mark: { x: 0.84, y: 0.32, size: 0.66, tilt: 0.9, spin: 0.09 },
  },
  services: {
    blobs: [
      { x: 0.5, y: 0.35, r: 0.50, color: RUST, ax: 0.12, ay: 0.05, speed: 0.21, phase: 0.3 },
      { x: 0.1, y: 0.7, r: 0.38, color: CREAM, ax: 0.05, ay: 0.06, speed: 0.15, phase: 1.7 },
      { x: 0.9, y: 0.6, r: 0.38, color: EMBER, ax: 0.06, ay: 0.08, speed: 0.26, phase: 3.3 },
      { x: 0.5, y: 0.9, r: 0.25, color: AMBER, ax: 0.15, ay: 0.04, speed: 0.31, phase: 0.9 },
    ],
    mark: { x: 0.5, y: 0.95, size: 1.05, tilt: 0.1, spin: 0.06 },
  },
  work: {
    blobs: [
      { x: 0.7, y: 0.6, r: 0.50, color: RUST, ax: 0.08, ay: 0.06, speed: 0.2, phase: 2.4 },
      { x: 0.95, y: 0.1, r: 0.38, color: CREAM, ax: 0.05, ay: 0.05, speed: 0.17, phase: 0.8 },
      { x: 0.25, y: 0.75, r: 0.38, color: EMBER, ax: 0.09, ay: 0.05, speed: 0.29, phase: 1.5 },
      { x: 0.6, y: 0.3, r: 0.20, color: AMBER, ax: 0.12, ay: 0.07, speed: 0.34, phase: 3.8 },
    ],
    mark: { x: 0.14, y: 0.3, size: 0.72, tilt: 1.3, spin: -0.08 },
  },
  contact: {
    blobs: [
      { x: 0.3, y: 0.4, r: 0.50, color: RUST, ax: 0.09, ay: 0.06, speed: 0.2, phase: 1.9 },
      { x: 0.05, y: 0.9, r: 0.38, color: CREAM, ax: 0.05, ay: 0.05, speed: 0.16, phase: 2.9 },
      { x: 0.75, y: 0.3, r: 0.35, color: EMBER, ax: 0.07, ay: 0.07, speed: 0.27, phase: 0.4 },
      { x: 0.4, y: 0.75, r: 0.20, color: AMBER, ax: 0.13, ay: 0.06, speed: 0.33, phase: 2.2 },
    ],
    mark: { x: 0.74, y: 0.72, size: 0.84, tilt: -0.8, spin: 0.07 },
  },
} satisfies Record<string, AsciiPreset>;

export type AsciiVariant = keyof typeof ASCII_PRESETS;
