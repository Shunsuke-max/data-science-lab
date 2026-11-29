# 01 — 線形回帰 / Linear regression

## 目標
観測値と予測値を区別し、残差とMSEを説明し、最小二乗解を導出し、勾配降下法で近似する。

## 理論
モデルは $\hat y_i=ax_i+b$。残差は $e_i=y_i-\hat y_i$。目的関数は $L=\frac1n\sum_i(ax_i+b-y_i)^2$。
偏微分をゼロとすると $\sum_i(ax_i+b-y_i)=0$ および $\sum_i x_i(ax_i+b-y_i)=0$。第一式より $b=\bar y-a\bar x$。第二式へ代入すると $a=\sum_i(x_i-\bar x)(y_i-\bar y)/\sum_i(x_i-\bar x)^2$。

行列形式 $X=[x,1]$ では $L=\|X\theta-y\|^2/n$、勾配は $2X^T(X\theta-y)/n$。正規方程式は $X^TX\theta=X^Ty$。実務では逆行列を明示的に計算せず、QR/SVD等に基づく `numpy.linalg.lstsq` を利用する。

ヘッセ行列 $2X^TX/n$ は半正定値なので凸問題。xが定数でなければ正定値になり解は一意。固定学習率の勾配降下法では、最大固有値を λmax として $0<\eta<2/\lambda_{max}$ が収束条件。

## 限界
モデルが線形であることと、誤差の正規性は別の仮定。OLSの計算自体に正規性は不要だが、古典的な有限標本のt検定などには追加仮定が必要。訓練誤差は汎化性能を保証しない。因果関係の主張には識別の仮定が必要。

## 参考
- James et al., An Introduction to Statistical Learning: https://www.statlearning.com/
- scikit-learn linear models: https://scikit-learn.org/stable/modules/linear_model.html
- NumPy least squares: https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html
