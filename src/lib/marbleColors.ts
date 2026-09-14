import type { Color } from 'three'
import { Color as ThreeColor } from 'three'

/**
 * Curated palette rather than a random hue wheel — a few saturated jewel tones
 * cut with bone and ink so the pile reads as considered instead of confetti.
 */
const PALETTE = [
  '#d94f36',
  '#e8863a',
  '#efc44d',
  '#5f9e6b',
  '#2c8a8a',
  '#35568f',
  '#6a4b96',
  '#c04a76',
  '#ece3d6',
  '#23232b',
]

const SWATCHES = PALETTE.map((hex) => new ThreeColor(hex).convertSRGBToLinear())

/** Mulberry32 — deterministic PRNG from a 32-bit seed. */
function mulberry32(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function marbleColor(index: number, target = new ThreeColor()): Color {
  const rand = mulberry32(index * 2654435761)
  target.copy(SWATCHES[Math.floor(rand() * SWATCHES.length)])
  // Slight per-marble value shift so identical swatches still read apart.
  return target.multiplyScalar(0.82 + rand() * 0.36)
}
