# Teaching guide — Linear Regression / 線形回帰

本資料は独自教材。GCI Worldの公式資料ではない。60–90分の講義と自習を想定し、初学者の前提知識に応じて発展項目を分離する。

| 時間（分） | 学習活動 | 到達基準 | English prompt |
|---|---|---|---|
| 0–10 | 表と散布図、未知の入力 | 観測と予測を区別 | What can we infer from five observations? |
| 10–20 | 直線の傾き・切片・入力 | 入力とパラメータを説明 | What changes when we change the input but keep the model fixed? |
| 20–35 | 残差と損失 | 符号・絶対値・二乗の比較 | Why does summing signed residuals fail as an accuracy measure? |
| 35–50 | 最小化・勾配 | 更新方向と学習率 | Why can a large learning rate cause divergence? |
| 50–65 | 射影と正規方程式 | 散布図とベクトル空間の区別 | What is orthogonal to the residual vector? |
| 65–80 | 標準化・データ生成 | 誤差項と残差、尺度の違い | Does rescaling change the OLS prediction function? |
| 80–90 | 自分の言葉で説明 | 未知の問題へ応用 | Would perfect training fit guarantee accurate future predictions? |

## English explanation script
**Observation and model.** Each dot is a recorded pair. The line is not the data itself: it is a rule that maps an input to a prediction. Finite observations do not uniquely determine this rule.

**Slope and intercept.** The slope is the change in predicted output per unit of input. The intercept is the prediction at zero input. Changing the unit of the input changes the numerical slope, but not the underlying prediction if the coefficients are transformed consistently.

**Loss.** A signed residual can be positive or negative. Summing residuals allows cancellation. Absolute and squared losses prevent that cancellation, but produce different optimal models. Least squares minimizes squared residuals.

**Optimization.** Each line corresponds to a point in parameter space. Gradient descent updates this point opposite to the gradient, scaled by a learning rate. Convergence depends on the curvature and step size.

**Statistics.** In a simulation we know the conditional mean. In practice we estimate it from a finite sample. A residual is the difference from the fitted prediction, not necessarily the unobserved population error.

## Teach-back rubric (0–2 points each)
0: unable to explain; 1: explains with an example; 2: derives or applies correctly in an unfamiliar example.
- Distinguish input, parameter, prediction and observation.
- Explain the sign of a residual.
- Calculate MAE/MSE and compare their minimizers.
- Derive gradient and interpret a learning rate.
- Explain orthogonality in observation-vector space.
- Explain how a change in units affects coefficients.
- Distinguish error, residual, estimator and estimate.
- Identify why outliers and extrapolation need caution.

## Question bank
1. If a slope is zero, what can the model still predict?
2. If x is measured in minutes instead of hours, does the slope increase or decrease?
3. Is an intercept outside the observed range scientifically meaningful?
4. Why are residuals measured vertically in OLS?
5. When does the least-squares coefficient fail to be unique?
6. Can a polynomial regression be linear in its parameters?
7. Why can a point with high leverage have a small fitted residual?
8. Under what error assumptions is OLS maximum likelihood?
9. Why does a small training MSE not prove good generalization?
10. How would you distinguish model bias from random noise?

## Usage
Use the presentation toggle on the website to isolate one section. Ask learners to predict before manipulating the controls. Treat the displayed visit count as navigation progress, not as mastery. For advanced questions, refer to the mathematical notes and reproducible notebook.
