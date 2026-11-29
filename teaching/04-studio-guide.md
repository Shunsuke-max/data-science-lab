# Learning Studio instructor guide / 講師用ガイド

## Goals / 到達目標
By the end, learners can distinguish observation, prediction, residual and loss; map a line to a point in parameter space; derive OLS with an intercept; and distinguish fit, generalization, identifiability and causal interpretation.
観測・予測・残差・損失を区別し、直線とパラメータ空間の点を対応づけ、切片付きOLSを導出し、当てはまり・汎化・識別可能性・因果を区別できる。

## 90-minute class / 90分の講義例
| Time | Activity | Evidence of learning |
|---|---|---|
| 0–10 | Ask for a prediction at an unseen x. | Learner states an assumption. |
| 10–25 | Manipulate slope, intercept and query. | Explain slope at positive, zero, negative x. |
| 25–40 | Cancel residuals and compare MAE/MSE. | Calculate the two-residual example. |
| 40–55 | Move one point in the parameter plot; compare gradients. | Explain why a gradient is not a direction straight to the optimum. |
| 55–70 | Derive centered OLS and revisit projection. | Compute Sxy, Sxx; explain why mean point is on line. |
| 70–85 | Compare regularization, bias/variance and NIST calibration. | Explain why R² and residual magnitude answer different questions. |
| 85–90 | Teach-back. | Score the explanation using the rubric. |

For a beginner class, hide advanced mathematics using Explore. For deeper instruction, switch to Deep Dive or All. Teach mode presents a separate rubric rather than automatically grading free-text. No responses are transmitted; state is session-only except the language preference.

## Misconceptions / 誤解
- “A small sum of residuals means good fit.” Ask for +2 and −2, then compare mean, MAE and MSE.
- “Increasing slope improves prediction.” Hold x fixed at zero, then a negative value. Accuracy requires comparing against observed outcomes.
- “The gradient points straight to the minimum.” Use elongated contours: negative gradient gives the steepest instantaneous decrease in Euclidean parameter coordinates.
- “All residuals are perpendicular to the fitted line.” Distinguish vertical residuals in input/output coordinates from projection in observation-vector space.
- “Lasso guarantees better test error.” Regularization changes the fitting objective, not a guarantee.
- “A uniquely predicted response means a unique coefficient vector.” Compare duplicate predictors; move the allocation while keeping the sum constant.
- “High R² proves agreement or causation.” Use NIST residual plot and a confounding example.

## Transfer tasks / 応用課題
1. Without moving the sliders, calculate prediction at x=-1 for a=1.2, b=.8. Check the studio. Answer: -0.4.
2. Show that the original five-point centered sums are Sxx=10 and Sxy=12. Hence a=1.2 and b=.8.
3. For MSE+λa² with λ=2 and unpenalized b, derive a=.6 and b=2.6. Compare loss with the unregularized solution.
4. Explain the difference between Monte Carlo bias², variance and irreducible noise. Try degree 2 with zero noise.
5. For identical inputs x1=x2, find all pairs whose sum is 1.2, and identify the smallest norm pair.
6. Download NIST CSV, reproduce coefficients using NumPy or scikit-learn; explain why R² near one does not imply zero measurement error.

## Scoring rubric / 評価基準
Use 0 (absent), 1 (partial), 2 (correct) per item: definitions, numerical example, mathematical explanation, limitations. Maximum 8. Give written feedback rather than claiming that a page visit indicates mastery.

## Provenance and verification
NIST StRD Norris: https://itl.nist.gov/div898/strd/lls/data/Norris.shtml . Numerical values cross-checked against the SciPy test fixture https://github.com/scipy/scipy/blob/main/scipy/stats/tests/data/nist_linregress/Norris.dat . The file lists y then x; studio stores x then y. Original numerical units are retained. The 36 measurements are all used for fitting, not held-out testing.
The studio uses actual calculations, synthetic data for teaching unless marked NIST, and fixed-seed Monte Carlo for reproducibility. It does not establish clinical or engineering calibration approval.
