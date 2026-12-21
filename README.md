# Kakutani Dichotomy / Volatility Drag Lab

Interactive laboratory demonstrating the Kakutani product-martingale dichotomy and its implications for the valuation of long-dated risky assets. A non-negative martingale wealth process can satisfy \( \mathbb{E}[X_t] = 1 \) for every \( t \) while converging to zero almost surely. The expectation is carried by exponentially rare jackpot paths.

**Live site:** https://PrakharQuant.github.io/kakutani-dichotomy-lab/

![Screenshot placeholder](https://via.placeholder.com/800x400?text=Kakutani+Lab+Screenshot)

## Mathematical Background

Consider i.i.d. non-negative random variables \( Y_t \) with \( \mathbb{E}[Y_t] = 1 \). The process

\[
X_0 = 1, \qquad X_t = \prod_{s=1}^t Y_s
\]

is a non-negative martingale, so \( \mathbb{E}[X_t] = 1 \) for all \( t \).

Let \( a = \mathbb{E}[\sqrt{Y_t}] \). By Jensen’s inequality \( a \le 1 \), with equality if and only if \( Y_t = 1 \) almost surely. Kakutani’s theorem then yields the dichotomy:

- If \( a = 1 \), then \( X_\infty = 1 \) a.s.
- If \( a < 1 \), then \( X_\infty = 0 \) almost surely.

Moreover \( \mathbb{E}[\sqrt{X_t}] = a^t \), which decays exponentially when \( a < 1 \).

**Fair-coin example.** \( Y = 1.5 \) or \( 0.5 \) with equal probability. Then \( \mathbb{E}[Y] = 1 \) and

\[
a = 0.5\sqrt{1.5} + 0.5\sqrt{0.5} \approx 0.966.
\]

A typical path after 50 heads and 50 tails has wealth \( 0.75^{50} \), which is negligible, while the rare paths that stay mostly up carry the unit expectation.

In the asset-pricing interpretation \( X_t = \prod M_{s-1} R_s \) is the cumulative risk-adjusted return. The unique portfolio for which the product remains identically one is the growth-optimal (log-optimal, numéraire) portfolio satisfying \( 1 + R_t^* = 1/M_t \) almost surely.

## How to Run Locally

```bash
npm install
npm run dev          # development server
npm run build        # production build
npm test             # unit tests
```

## GitHub Pages Deployment

The repository contains a GitHub Actions workflow (`.github/workflows/deploy.yml`) that:

1. Installs dependencies
2. Runs the test suite
3. Builds the Vite project
4. Deploys the `dist/` folder to GitHub Pages

The Vite configuration sets `base: '/kakutani-dichotomy-lab/'` so the site is correctly served as a project page.

## Modules

- **Simulator** – Path-wise visualization of the martingale, expected-value line, typical (geometric-mean) path, summary statistics, and optional log scale.
- **Whale Curve** – Cross-sectional histogram of terminal wealth on a log scale, illustrating mass near zero and the extreme right tail.
- **SDF / Growth-Optimal** – Numerical solution for the log-optimal portfolio weight in a simple two-state market and cumulative product paths for the growth-optimal portfolio, the risk-free bond, and the risky asset.
- **Theory** – Concise statement of the model, Kakutani dichotomy, volatility-drag intuition, and SDF interpretation.

## Limitations and Numerical Caveats

- Simulations use a finite number of paths; the rarest jackpot outcomes are under-sampled for large \( t \).
- The growth-optimal solver uses a dense grid search (exact for the two-point market).
- All calculations are client-side and deterministic given a seed.
- The model assumes i.i.d. increments; serial dependence is outside the scope of the classic Kakutani statement used here.

## Citation

Ian Martin, “On the Valuation of Long-Dated Assets,” *Journal of Political Economy* 120(2), 2012.  
The product-martingale dichotomy is due to Shizuo Kakutani (1948).

## Why This Project Matters

Building an interactive, mathematically faithful laboratory that communicates a subtle almost-sure versus in-expectation distinction is a concrete signal of quantitative competence. It demonstrates:

- system-building skill (Vite + React + TypeScript + GitHub Actions + static deployment),
- mathematical understanding of martingales, Jensen’s inequality, and growth-optimal portfolios,
- the ability to turn abstract theory into clear, reproducible visualizations.

## Credits

Built by **Prakhar Gupta**

- [Gmail](mailto:bestofprakhar@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/prakhar-gupta-5b7250372/)
- [Twitter / X](https://x.com/PrakharQuant)
