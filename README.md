# タイプクラフト（romaji-typing）

[公開版で遊ぶ](https://ypsilonmeister.github.io/romaji-typing/)

小学2年生の子どものためのローマ字入力れんしゅうアプリ。画面のキーボードで次に押すキーと使う指を確認しながら、かなをローマ字で入力します。

- **レッスン** — Stage A（ホームポジション）から始め、クリアすると Stage B（中指の上段）が開きます。
- **テーマで あそぶ** — 好きなテーマを選び、そのテーマのことばを打ちます。
- **しりとり** — アプリと交互に、前のことばに続くことばをローマ字で打ちます。

物理キーボードを使い、日本語 IME をオフにして英字を直接入力できる状態にしてください。

## 開発

Node.js 22 系を使う（Vite の要件は 20.19 以上または 22.12 以上）。

```sh
npm ci
npm run dev      # 開発サーバー（表示されたURLの /romaji-typing/ を開く）
npm test         # Vitest
npm run build    # 型チェックと dist/ へのビルド
npm run preview  # ビルド結果の確認
```

ビルド結果のブラウザスモークテストは、`npm run build` の後に `npx playwright install chromium` と `npm run test:smoke` を実行します。

PR では GitHub Actions がテスト、型チェック、ビルド、Chromium でのスモークテストを実行します。
`main` への push で、GitHub Actions がテストとビルドを行い、GitHub Pages に公開する。

## 設計文書

- [仕様骨格 v0.1](spec-v0.1.md) — 初期の骨格
- [仕様骨格 v0.2](spec-v0.2.md) — 決定5点の反映
- [詳細仕様 v0.3](spec-v0.3-detail.md) — ローマ字対応表・照合ルール、指の割り当てとレッスン構成、テーマ別単語パック、進捗データと画面遷移

## 前提

- 対象デバイス: MacBook Air（ChromeOS Flex）の物理キーボード、Chrome ブラウザ
- 技術構成: TypeScript + React + Vite、GitHub Pages、Vitest・Playwright。進捗と練習記録は端末内の IndexedDB に保存します。
- 設計原則: 点数を目的にしない、減点なし、ドリル型の反復にしない（yubi-labo の家族の合意を継承）
