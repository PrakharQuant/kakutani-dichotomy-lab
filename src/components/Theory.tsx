export default function Theory() {
  return (
    <div className="max-w-3xl space-y-8 prose prose-invert">
      <div>
        <h2 className="text-2xl font-bold">Theory</h2>
        <p className="text-slate-400">Notes based on Ian Martin's work on the valuation of long-dated assets and Kakutani's product martingale theorem.</p>
      </div>

      <section>
        <h3 className="text-lg font-semibold text-sky-400">Model Setup</h3>
        <p>Let Y_t be non-negative i.i.d. gross returns (or risk-adjusted returns) with E[Y_t] = 1. Define the wealth process</p>
        <p className="font-mono bg-slate-900 p-3 rounded">X_0 = 1, X_t = product of Y_s from s=1 to t</p>
        <p>Then (X_t) is a non-negative martingale: E[X_t] = 1 for all t.</p>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-sky-400">Kakutani Dichotomy</h3>
        <p>Let a = E[sqrt(Y_t)]. By Jensen's inequality a is at most 1, with equality if and only if Y_t = 1 almost surely.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>If a = 1, then X_infinity = 1 almost surely.</li>
          <li>If a is less than 1, then X_infinity = 0 almost surely.</li>
        </ul>
        <p>Moreover E[sqrt(X_t)] = a to the power t, which goes to 0 exponentially fast when a is less than 1.</p>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-sky-400">Volatility Drag Intuition</h3>
        <p>For the fair coin (+50% or -50%): the geometric mean is sqrt(1.5 times 0.5) = sqrt(0.75) which is about 0.866 (less than 1). After 50 up and 50 down, wealth is about 0.75 to the power 50, which is tiny, even though the arithmetic expectation stays 1.</p>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-sky-400">SDF Interpretation</h3>
        <p>In asset pricing, X_t is the product of successive M times R terms (the cumulative risk-adjusted return). The expectation equals 1 by no-arbitrage, yet almost every path collapses to zero. The expectation is carried by exponentially rare jackpot paths: either asset-specific good news or aggregate disasters (large M).</p>
        <p>The unique asset for which the cumulative product stays at 1 is the growth-optimal (log-optimal / numeraire) portfolio: 1 + R_t star equals 1 over M_t almost surely.</p>
      </section>

      <section>
        <h3 className="text-lg font-semibold text-sky-400">Why This Matters</h3>
        <p>Long-dated assets derive their value from rare extreme outcomes rather than from typical paths. This is a fundamental feature of risk-neutral pricing and has implications for the valuation of equities, insurance, climate-related claims, and any asset with a long horizon.</p>
      </section>

      <section className="text-sm text-slate-500 border-t border-slate-800 pt-6">
        <p>Citation: Ian Martin, On the Valuation of Long-Dated Assets, Journal of Political Economy, 2012. The mathematical dichotomy is due to Shizuo Kakutani (1948).</p>
        <p className="mt-4">Built by <strong>Prakhar Gupta</strong></p>
        <div className="flex gap-4 mt-2">
          <a href="mailto:bestofprakhar@gmail.com" className="text-sky-400 hover:underline">Gmail</a>
          <a href="https://www.linkedin.com/in/prakhar-gupta-5b7250372/" className="text-sky-400 hover:underline" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://x.com/PrakharQuant" className="text-sky-400 hover:underline" target="_blank" rel="noopener">Twitter / X</a>
        </div>
      </section>
    </div>
  )
}
