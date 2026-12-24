# origami-ai
A collection of original origami designs created with AI and folded by humans.

# Origami × AI — Blossom

A bilingual, static origami site for GitHub Pages. No build step, analytics, external fonts or backend. The diagram downloads, typefaces and sample photographs are local files.

## プレビュー

展開したフォルダの `index.html` をブラウザで開きます。スマートフォンではブラウザのファイル閲覧機能によって JavaScript が動かないことがあります。公開用はこのフォルダ一式です。単体で配布するプレビュー用HTMLは公開用フォルダに入れません。

- 日本語が初期表示です。URL の末尾に `?lang=en` を付けると英語で開きます。
- `#fold`、`#colors`、`#story` は各項目へのリンクです。英語の配色画面なら `?lang=en#colors` です。
- 色は各端末内で処理されます。残したい配色は PNG として保存できます。
- 基本編（24 mm）は10〜15ページ、試し折り（27 mm・未検証）は18〜21ページの原寸図は対応する紙に100％で片面印刷します。10ページの目盛りが50 mmになるか確認してください。

Pages 1–16 contain the 24 mm guide. Pages 17–21 document the Christmas prototype with separate untested 27 mm patterns. Do not mix the two sets.

## 公開と更新

GitHub Pages では `index.html` があるディレクトリを公開元とします。相対リンクのためリポジトリ名を含むURLでも使えます。ZIPそのものを置いてもウェブページにはなりません。公開前に写真、折り方、クレジット、両言語のPDFを確認してください。

- 写真を変更する場合は、位置情報などのメタデータを除いた新しいファイルで `assets/ 内の該当する WebP 画像` を差し替えます。`index.html` で幅と高さ、日本語の alt と英語の data-alt を更新し、`style.css` の .sample でトリミングを調整します。
- 本文の日本語と英語は `index.html` の t-ja と t-en にあります。操作ラベルは同ファイルの aria-label と data-en、配色の設定は `app.js` にあります。
- 折り図は `diagrams/` の日本語A4、英語A4、英語US Letterの3ファイルです。ファイル名を保って更新すると既存のリンクが使えます。枚数、工程番号、印刷指定を変更したらサイトの表記も合わせてください。
- 別の組み方を追加するときは、第一弾のURLと折り図を維持したまま、新しいページと写真を `02/` に置きます。`editions.js` の href、photo、ja、en を設定して ready を true にすると「ほかの作品」にリンクが出ます。英語ページは同じ言語指定を受け取るようにします。単なる色違いの写真なら、一作目のページに追加しても構いません。

## Notice

OpenAIのロゴをモチーフにした非公式・非営利のファン作品です。OpenAIの公式作品・公認作品ではありません。

This is an unofficial, non-commercial fan work inspired by the OpenAI logo. It is neither an official OpenAI product nor endorsed by OpenAI.

DM Sans and Fraunces are distributed under the SIL Open Font License. The license texts are in `assets/`.
