# Statistical learning — instructor guide

This is an independent educational resource, not official GCI World material.

## 1. Likelihood and the choice of loss
For fixed inputs and independent Gaussian errors with common positive variance, the negative conditional log-likelihood is n log(σ√(2π))+SSE/(2σ²). For fixed σ, minimizing it over coefficients is equivalent to OLS. Estimating σ jointly also gives OLS coefficients when the residual variance is positive. For independent Laplace errors of common positive scale s, the negative log-likelihood is n log(2s)+Σ|e|/s, yielding LAD. Gaussian and Laplace scale parameters are not the same standard deviation: the latter SD is √2 s. These are model assumptions, not evidence that real errors are Gaussian or Laplace.

Prompt: If a residual doubles, how do the two likelihood penalties change?
Answer: the Gaussian excess NLL is multiplied by four; Laplace by two.

## 2. Inference with fixed inputs
Let Y=Xβ+ε, with independent N(0,σ²) errors, full rank and n>2. In simple regression with intercept, β̂ is a linear function of Y. Var(â|X)=σ²/Sxx. Estimate σ² by SSE/(n−2), not SSE/n, for unbiased residual variance estimation. A Student t pivot yields pointwise confidence intervals for the conditional mean. A future response adds independent error variance σ²; its prediction interval is wider. Coverage is a repeated-sampling property, not a posterior probability for a fixed parameter. The browser uses exact numerical inversion of the Student t tail.

Prompt: Why does increasing sample size shrink mean-response uncertainty but not remove future-observation variability?
Answer: the estimation term decreases as information grows; the irreducible error term remains.

## 3. Generalization
The polynomial lab fixes a grid of 12 training inputs and uses an independent seeded set of 80 test inputs. It fits degrees 0–9 by QR using scaled monomial features. Since the spaces are nested, empirical squared training error cannot increase with degree, apart from numerical roundoff. Test error has no such monotonic guarantee. Changing noise scales both datasets; resampling changes only training noise. The interactive test curve is pedagogical: in real experiments use validation data for model selection and a final held-out test set only after choices are fixed. The difference between test MSE and theoretical expected risk matters: the former is a finite-sample estimate.

Expected squared error at fixed x decomposes into irreducible variance, squared bias and variance of the fitted prediction when the test outcome is independent of training data. A single sample cannot establish that decomposition empirically. For a nonlinear true mean, a straight-line fit can be systematically biased even with abundant data.

## 4. Diagnostics and rank
Residual-versus-input plots can suggest a nonlinear mean structure or nonconstant conditional variance. OLS can remain unbiased under heteroscedasticity if E[ε|X]=0, while classical homoscedastic standard errors become inappropriate. Robust standard errors address inference under additional regularity conditions, not misspecification of the mean. The collinearity lab generates standardized Gaussian features with correlation ρ and a true response β₁=β₂=1. As ρ→1, individual coefficients become less stable. Perfect collinearity means rank deficiency; equivalent coefficient vectors may yield identical fitted values. The minimum-norm solution is selected by the Moore–Penrose pseudoinverse; it is not evidence that its coefficients are uniquely identifiable.

## 5. Exercises and assessment
| Task | Expected explanation |
|---|---|
| Compare Gaussian and Laplace excess NLL at e=1 and e=2 | Quadratic versus linear penalties |
| Compare confidence and prediction intervals at x=3 and x=0 | Leverage grows away from mean; future noise remains |
| Increase n while fixing sigma | Sampling SD of slope decreases |
| Find a degree with lower training MSE but higher test MSE | More flexibility can fit noise |
| Toggle curved mean and heteroscedasticity separately | Mean and variance assumptions differ |
| Increase ρ and resample response noise repeatedly | Individual coefficients vary despite similar fitted MSE |
| Explain what QR does | Solves full-rank least squares without explicitly forming XᵀX |

## References
- An Introduction to Statistical Learning, chapters 2–3: https://www.statlearning.com/
- NIST Engineering Statistics Handbook, regression: https://www.itl.nist.gov/div898/handbook/
- NumPy least squares documentation: https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html
