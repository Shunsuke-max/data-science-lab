# Data Science Lab

データサイエンスを直感・数式・実装・指導の観点から学ぶ、独自のバイリンガル教材プロジェクト。

## 現在の教材
- 01 線形回帰 — [ブラウザ教材](index.html) / [理論](docs/01-linear-regression.md) / [講師ノート](teaching/01-linear-regression.md) / [Notebook](notebooks/01-linear-regression.ipynb)

## 学習マップ
1. 数学：線形代数、微積分、確率、情報理論
2. データ：Python、前処理、EDA、可視化
3. 統計：推定、検定、回帰、実験設計
4. 機械学習：分類、木、アンサンブル、クラスタリング、次元削減、評価
5. 深層学習：ニューラルネットワーク、最適化、表現学習
6. 意思決定：因果推論、ビジネス分析、MLOps

## 実行
`index.html` をブラウザで開く。ブラウザ教材は外部依存・サーバー不要の静的HTML/CSS/JavaScript。描画と数値ロジックを段階的に分離しています。

Python: `python -m unittest discover -s tests -v`（標準ライブラリのみ）。NotebookはNumPy、Matplotlib、scikit-learnを使用。

## GitHub Pages
公開リポジトリのルートに全ファイルを置き、Settings → Pages → Deploy from a branch → main / (root) → Save。

## 編集方針
すべて独自作成。非公開講義・課題・個人情報を含めない。データは合成データまたは出典・ライセンスが明確なもの。各教材で数式・実装・可視化の整合性を検証する。

Node.js smoke check: `node tests/browser-smoke.cjs` (mock DOM; not a real browser).

## 教材の構造
- `assets/regression.js`: 回帰、MSE、勾配降下法と共有状態
- `assets/explore.js`: 基本実験、残差、座標変換
- `assets/advanced.js`: データ生成、補間、損失、幾何学、診断、講義表示
- `assets/styles.css`: 共通表示
- [講師用ガイド](teaching/02-teaching-guide.md)
- [品質監査と改善トラッカー](reviews/2026-11-29-linear-regression-audit.md)

## 品質チェック
```sh
python -m unittest discover -s tests -v
node tests/browser-smoke.cjs
pip install -r requirements-dev.txt
python -m playwright install chromium
python tests/browser-e2e.py
```
CIはPython・模擬DOM・Chromium・Notebookの検証を実行する構成。公開教材の表示はGitHub Pagesに依存します。進捗表示は訪問した節の記録であり、理解度の評価ではありません。

## Statistical learning labs
- `assets/math.js`: pure numerical routines (QR least squares, Student t quantiles, seeded sampling).
- `assets/statistical-learning.js`: pointwise confidence and prediction intervals, sampling distribution, Gaussian/Laplace likelihood, polynomial train/test comparison, residual diagnostics, multicollinearity, computed loss surface and playback.
- `tests/math-kernel.cjs`: independent numerical verification.
- [Statistical learning instructor guide](teaching/03-statistical-learning.md)

The site uses native MathML for selected equations and remains a static, dependency-free browser lesson. The data and random samples are synthetic. The interactive test set is for instruction only, not a model-selection protocol.

## Learning Studio / 学習スタジオ
- [Learning Studio](studio.html): bilingual Explore, Deep Dive, Teach and All modes; shared prediction/parameter charts, live Python, guided OLS derivation, residual cancellation, regularization, five formative questions, and NIST Norris calibration observations.
- [Studio instructor guide](teaching/04-studio-guide.md). All calculations run locally; no learner data is transmitted. NIST provenance is linked in the studio. Scores are formative only.
