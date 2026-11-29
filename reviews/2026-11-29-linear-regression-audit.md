# Linear regression quality audit and implementation tracker

## Scope
Review the current website, mathematical derivations, visualizations, bilingual content, instructor materials, Python and notebook code, and tests. This tracker distinguishes implemented code from verified outcomes and future work. No learner usability study or actual live-site assessment has been performed in this change.

## Confirmed issues and acceptance criteria
| ID | Finding | Acceptance criterion | Status |
|---|---|---|---|
| B01 | Iteration cap mislabeled as divergence | convergence, limit, numerical failure separated | implemented, mock verified |
| B02 | Shared model and parameter space disagree | model edits and optimum update both views | implemented, mock verified |
| B03 | Every input redraws all figures | local input only redraws related experiment | implemented for range and selector events; some reset and language events intentionally refresh all |
| B04 | Metric selector implies new optimizer | explicitly distinguish metric from objective, compare OLS/LAD | implemented, mock verified |
| B05 | Data/line clipping | dynamic main scatter; outside parameter domain explicit | partially addressed; browser visual audit pending |
| B06 | Test only covers first inline script | integrated test loads all scripts | implemented; integrated mock and Chromium CI passed |

## Educational backlog
| Area / original IDs | Implemented in this revision | Remaining / follow-up |
|---|---|---|
| E01–E08 data basics | row–point correspondence, features/target, observed/unseen, simulated population | real context examples and detailed sampling explanation |
| E09–E15 model choice | coefficients, training loss, prediction at x=6, exact nonuniqueness demo, linear-in-coefficients clarification | nonlinear data preset and train/test model-family comparison |
| E16–E22 parameters | signed slope slider, sensitivity, numeric inputs, unit changes | decomposed ax+b, direct manipulation, multivariable interactive example |
| S01–S12 statistics | seeded sample, n/σ, true mean, fitted line, error vs residual, estimator distinction, outlier influence | conditional distribution, sampling distribution, confidence/prediction intervals, misspecification and held-out evaluation |
| M01–M12 loss | cancellation, absolute/squared/Huber curves, MAE vs MSE optima, RMSE units, pointwise table | area view, interactive residual cancellation, likelihood derivations, empirical vs expected risk lab |
| G01–G12 geometry | design matrix, prediction vector, orthogonal coordinate visualization, normal equations, rank and QR/SVD notes | interactive basis/rank examples, multicollinearity, pseudoinverse |
| O01–O15 optimization | convergence status, gradient values, excess loss, reset/undo, computed contour comparison, learning-rate threshold | main landscape legend/contours/3D, gradient arrow, playback and initial-condition comparisons |
| U01–U20 UI | sticky navigation, section anchors, language preference, visited sections, numeric inputs, presentation, some focus styles | full bilingual and accessibility audit, direct graph manipulation, math typesetting, mobile visual testing |
| T01–T15 engineering | CSS and regression JS separated, local render functions, deterministic simulation, development requirements and teaching guide | shared pure numerical package, Astro/TypeScript migration decision, fixture and translation extraction, dependency lock, license |
| Instructor | 90-minute bilingual teaching guide, prompts and teach-back rubric, presentation mode | expanded question bank, delivery trial, real student assessment |

## Verification
Mock-DOM checks cover initial and optimal MSE, LAD comparison, shared parameter state, local updates, numeric parameter entry, gradient-descent convergence and divergence, undo, bilingual switch, zero-noise sample, exact interpolation and orthogonality. GitHub Actions run 46256623947 completed successfully: Python unittest, integrated Node mock DOM, real Chromium interaction test (including 375px viewport overflow check), and Notebook execution. The first Chromium assertion failed while the parameter-space disclosure was closed; after opening it before the assertion, the full workflow passed. Human visual review and live Pages verification are still pending.

## Definition of done
- Mathematical claims supported by derivations or reproducible calculations.
- Every displayed graph reflects its source calculation and has labels/units/legend where relevant.
- Tested interaction and accessibility on desktop and mobile, no uncaught browser errors.
- Teaching prompts evaluate explanation and transfer, not merely visits.
- No nonpublic course assets or student data.

## Delivery
PR #2 merged at a83d1391ea4488036f37cef04f2eafd1ec26c54c. CI: https://github.com/Shunsuke-max/data-science-lab/actions/runs/46256623947

## Second improvement cycle — statistical learning
Implemented on the statistical-learning-labs branch: Gaussian and Laplace negative log likelihood (common positive scale), exact numerical Student t quantiles, pointwise confidence/prediction intervals, 400-sample slope histogram, degree 0–9 QR polynomial fit with independent test data, mean misspecification/heteroscedasticity residual plots, collinearity experiment, contour/gradient overlay, computed oblique loss surface, playback, pointer manipulation of line handles, selected native MathML, cached t quantiles and sampling draws, skip link, improved labels and separate pure math kernel. New instructor guide and tests added.

**Verification:** pure numerical and five-script mock DOM checks passed during development. Real Chromium and CI results are recorded separately after completion.

**Still open:** fully centralized translation/fixtures and pure numerical architecture; systematic visual/accessibility audit across browsers and assistive technology; full mathematical typesetting; interactive rank-deficient/pseudoinverse and multivariate contribution labs; learner evaluation; licensing decision; additional real-world examples; actual deployment verification. No claim of completing every original backlog item.

### Second cycle delivery
PR #3 merged at 33a339fd85253441659b711f24cbd9e5af5d1fb9. GitHub Actions run 46257823361 completed successfully: Python unittest, pure math kernel tests, integrated mock DOM, Chromium browser operations (including drag, statistical controls, playback and 375px overflow), and Notebook execution. Live GitHub Pages retrieval failed in the available web tool; deployment and human visual review remain unverified.
CI: https://github.com/Shunsuke-max/data-science-lab/actions/runs/46257823361

## Third cycle — editorial and visual quality
- Reordered core sections: observations, model choices, parameters, one-point residual, loss, optimization. Advanced likelihood follows the data-generation explanation. Coordinate transformation precedes conditioning. Derivation precedes projection.
- Rewrote major bilingual introductions; added learning goals, concrete tasks, summaries, symbol glossary, and selected mathematical typesetting. Kept advanced nonuniqueness as a disclosure.
- Added 29 visual legend groups and a local comparison of the current line with OLS/LAD, a one-residual readout, sum/divide MSE visualization, interval and risk readouts. Corrected the orthogonality statement to apply only at the optimum.
- Redesigned typography, spacing, semantic colors, chart legends, responsive controls, chapter navigation, and visible visited-section disclaimer. Scientific notebook styling, no decorative imagery or new dependencies.
- Mock-DOM integration and anchor/order checks passed during development. CI includes real Chromium, screenshots at desktop/mobile and multiple viewport overflow checks. Screenshots are evidence for subsequent visual review; do not confuse automated checks with a human learning study.
- Still open: full copyediting of every advanced note, every equation in MathML, color contrast and assistive technology audit, actual public Pages check, learner testing, and outstanding mathematical extension backlog.

### Third cycle delivery
PR #4 merged at 6956395d7ace7dfe3080482ff625082bec1cba46. First Chromium run found a model-comparison table extending the document width to 380px at a 375px viewport. Corrected table overflow using local scroll wrappers. Re-run 46260275482 passed Python tests, numerical kernel, integrated DOM, actual Chromium interaction/label/anchor checks and viewport widths 320/375/768px, screenshot capture, and notebook execution. Screenshot artifact: https://github.com/Shunsuke-max/data-science-lab/actions/runs/46260275482/artifacts/15309643069 . Captured images were not independently inspected visually in this chat; user-visible Pages deployment remains unverified. CI: https://github.com/Shunsuke-max/data-science-lab/actions/runs/46260275482
