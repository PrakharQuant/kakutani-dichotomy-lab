export interface MarketParams {
  rf: number          // gross risk-free
  yUp: number         // gross return up
  yDown: number       // gross return down
  pUp: number
}

export function portfolioReturn(pi: number, params: MarketParams): { up: number; down: number } {
  return {
    up: pi * params.yUp + (1 - pi) * params.rf,
    down: pi * params.yDown + (1 - pi) * params.rf,
  }
}

export function expectedLogGrowth(pi: number, params: MarketParams): number {
  const r = portfolioReturn(pi, params)
  return params.pUp * Math.log(Math.max(r.up, 1e-12)) + (1 - params.pUp) * Math.log(Math.max(r.down, 1e-12))
}

/** Numerically maximize E[log(1+R_p)] over π in [0,1] or slightly beyond */
export function solveGrowthOptimal(params: MarketParams): number {
  let bestPi = 0
  let bestVal = -Infinity
  const steps = 200
  for (let i = 0; i <= steps; i++) {
    const pi = i / steps
    const val = expectedLogGrowth(pi, params)
    if (val > bestVal) {
      bestVal = val
      bestPi = pi
    }
  }
  // refine around best
  const lo = Math.max(0, bestPi - 0.05)
  const hi = Math.min(1, bestPi + 0.05)
  for (let i = 0; i <= 100; i++) {
    const pi = lo + (hi - lo) * i / 100
    const val = expectedLogGrowth(pi, params)
    if (val > bestVal) {
      bestVal = val
      bestPi = pi
    }
  }
  return bestPi
}

export function simulateCumulativeProduct(
  t: number,
  pi: number,
  params: MarketParams,
  seed: number,
  nPaths = 50
): { time: number; optimal: number; bond: number; risky: number }[][] {
  // Returns array of paths, each path is array of points
  const paths: { time: number; optimal: number; bond: number; risky: number }[][] = []
  const rng = () => {
    // simple seeded
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  for (let p = 0; p < nPaths; p++) {
    const path: { time: number; optimal: number; bond: number; risky: number }[] = []
    let cumOpt = 1
    let cumBond = 1
    let cumRisky = 1
    path.push({ time: 0, optimal: 1, bond: 1, risky: 1 })

    for (let s = 1; s <= t; s++) {
      const isUp = rng() < params.pUp
      const rRisky = isUp ? params.yUp : params.yDown
      const rPort = pi * rRisky + (1 - pi) * params.rf
      const m = 1 / rPort   // SDF for growth-optimal (approx, ignoring risk-free adjustment if rf!=1)

      // For pure growth-optimal, M * (1+R*) = 1 exactly
      cumOpt *= (1 / rPort) * rPort   // stays 1
      cumBond *= (1 / rPort) * params.rf
      cumRisky *= (1 / rPort) * rRisky

      path.push({
        time: s,
        optimal: cumOpt,
        bond: cumBond,
        risky: cumRisky,
      })
    }
    paths.push(path)
  }
  return paths
}
