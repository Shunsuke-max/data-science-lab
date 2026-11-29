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
`index.html` をブラウザで開く。初版は外部依存・サーバー不要の静的HTML。教材の規模が大きくなったらAstro等に移行する。

Python: `python -m unittest discover -s tests -v`（標準ライブラリのみ）。NotebookはNumPy、Matplotlib、scikit-learnを使用。

## GitHub Pages
公開リポジトリのルートに全ファイルを置き、Settings → Pages → Deploy from a branch → main / (root) → Save。

## 編集方針
すべて独自作成。非公開講義・課題・個人情報を含めない。データは合成データまたは出典・ライセンスが明確なもの。各教材で数式・実装・可視化の整合性を検証する。

Node.js smoke check: `node tests/browser-smoke.cjs` (mock DOM; not a real browser).
