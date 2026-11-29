# Teaching notes — Linear regression

対象: Pythonの基礎を学んだ初学者。25分のミニ講義案（暫定）。

| 時間 | 活動 | 評価 |
|---|---|---|
| 0–4分 | 5点に直線を当てる問い | 予測と観測を区別できる |
| 4–9分 | 直線を操作しMSEを比較 | 残差の符号と二乗の意味を説明 |
| 9–15分 | 偏微分と最小二乗解を導出 | 両偏微分が0になる意味を説明 |
| 15–21分 | 勾配降下法と学習率の操作 | 大きい学習率が発散しうる理由を説明 |
| 21–25分 | 演習と振り返り | 未知データでの評価が必要と説明 |

## English prompts
- What changes when you increase the slope while keeping the intercept fixed?
- Why do we square the residuals instead of averaging them directly?
- Does a smaller training error guarantee a better prediction on new data?
- Why might a large learning rate make the loss increase?

## よくある誤解
- 回帰直線は全データを通る必要がある → MSEを最小化する直線。
- 勾配は残差そのもの → 勾配はパラメータ変化に対する損失変化。
- 学習率を大きくすれば必ず速く収束する → 最小点の飛び越えや発散が起きうる。
- 回帰係数は因果効果 → 識別仮定がなければ因果効果とはいえない。

## 演習
1. (a,b)=(0,0) のMSEを手計算。答え: 22.8。
2. 最小二乗解を求める。答え: a=1.2, b=0.8, MSE=0.56。
3. 学習率0.025と0.1で50ステップ比較し、なぜ挙動が違うか説明する。
