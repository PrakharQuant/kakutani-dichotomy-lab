/** Seeded PRNG using mulberry32 */
export function mulberry32(seed: number) {
  return function() {
    let t = seed += 0x6D2B79F5
    t = Math.imul(t ^ t >>> 15, t | 1)
    t ^= t + Math.imul(t ^ t >>> 7, t | 61)
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

export interface TwoPointDist {
  yUp: number
  yDown: number
  pUp: number
}

export function fairCoinDist(): TwoPointDist {
  return { yUp: 1.5, yDown: 0.5, pUp: 0.5 }
}

export function expectedY(dist: TwoPointDist): number {
  return dist.pUp * dist.yUp + (1 - dist.pUp) * dist.yDown
}

export function aValue(dist: TwoPointDist): number {
  return dist.pUp * Math.sqrt(dist.yUp) + (1 - dist.pUp) * Math.sqrt(dist.yDown)
}

export function theoreticalMedianWealth(t: number, dist: TwoPointDist): number {
  // For fair coin, geometric mean
  const geo = Math.pow(dist.yUp, dist.pUp) * Math.pow(dist.yDown, 1 - dist.pUp)
  return Math.pow(geo, t)
}

export interface PathSummary {
  eXt: number
  median: number
  pLt001: number
  pGt10: number
  a: number
  aPowT: number
  paths: number[][]
}

export function simulatePaths(
  nPaths: number,
  t: number,
  dist: TwoPointDist,
  seed: number
): PathSummary {
  const rng = mulberry32(seed)
  const paths: number[][] = []
  const finalWealths: number[] = []

  for (let i = 0; i < nPaths; i++) {
    const path = [1]
    let x = 1
    for (let s = 0; s < t; s++) {
      const y = rng() < dist.pUp ? dist.yUp : dist.yDown
      x *= y
      path.push(x)
    }
    paths.push(path)
    finalWealths.push(x)
  }

  finalWealths.sort((a, b) => a - b)
  const median = finalWealths[Math.floor(nPaths / 2)]
  const eXt = finalWealths.reduce((s, v) => s + v, 0) / nPaths
  const pLt001 = finalWealths.filter(v => v < 0.01).length / nPaths
  const pGt10 = finalWealths.filter(v => v > 10).length / nPaths
  const a = aValue(dist)

  return {
    eXt,
    median,
    pLt001,
    pGt10,
    a,
    aPowT: Math.pow(a, t),
    paths,
  }
}

export function crossSectionalHistogram(finalWealths: number[], bins = 40): { bin: number; count: number }[] {
  if (finalWealths.length === 0) return []
  const min = Math.min(...finalWealths)
  const max = Math.max(...finalWealths)
  const logMin = Math.log10(Math.max(min, 1e-10))
  const logMax = Math.log10(Math.max(max, 1e-10))
  const step = (logMax - logMin) / bins
  const counts = new Array(bins).fill(0)

  for (const w of finalWealths) {
    const logW = Math.log10(Math.max(w, 1e-10))
    let idx = Math.floor((logW - logMin) / step)
    if (idx >= bins) idx = bins - 1
    if (idx < 0) idx = 0
    counts[idx]++
  }

  return counts.map((c, i) => ({
    bin: Math.pow(10, logMin + (i + 0.5) * step),
    count: c,
  }))
}
