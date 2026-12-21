import { describe, it, expect } from 'vitest'
import { fairCoinDist, expectedY, aValue, simulatePaths } from '../lib/simulation'
import { solveGrowthOptimal, type MarketParams } from '../lib/sdf'

describe('Kakutani math', () => {
  it('fair coin has E[Y] = 1', () => {
    const d = fairCoinDist()
    expect(expectedY(d)).toBeCloseTo(1, 10)
  })

  it('a ≈ 0.966 for fair coin', () => {
    const d = fairCoinDist()
    const a = aValue(d)
    expect(a).toBeCloseTo(0.9659, 3)
    expect(a).toBeLessThan(1)
  })

  it('a^t decays', () => {
    const d = fairCoinDist()
    const a = aValue(d)
    expect(Math.pow(a, 100)).toBeLessThan(0.04)
  })

  it('seeded simulation is reproducible', () => {
    const d = fairCoinDist()
    const r1 = simulatePaths(100, 20, d, 123)
    const r2 = simulatePaths(100, 20, d, 123)
    expect(r1.eXt).toBe(r2.eXt)
    expect(r1.median).toBe(r2.median)
  })

  it('E[X_t] stays near 1 (allowing sampling variance)', () => {
    const d = fairCoinDist()
    // Heavy right tail means finite samples can deviate from the true mean of 1
    const r = simulatePaths(5000, 20, d, 42)
    expect(r.eXt).toBeGreaterThan(0.3)
    expect(r.eXt).toBeLessThan(3.0)
    // Median should be much smaller than the mean
    expect(r.median).toBeLessThan(0.5)
  })
})

describe('Growth-optimal', () => {
  it('solver returns finite weight', () => {
    const params: MarketParams = { rf: 1, yUp: 1.4, yDown: 0.7, pUp: 0.5 }
    const pi = solveGrowthOptimal(params)
    expect(Number.isFinite(pi)).toBe(true)
    expect(pi).toBeGreaterThanOrEqual(0)
    expect(pi).toBeLessThanOrEqual(1)
  })
})
