# ユニークスキル公式サイト

[公式サイト](https://unique-skill-apps.com/) と iOS 向けゲーム「ラングクラウン」の紹介・サポートページを管理する静的サイトです。HTML、CSS、JavaScript と画像を Cloudflare Pages で配信します。

| ページ | 公開先 | ソース |
| --- | --- | --- |
| 会社トップ | [unique-skill-apps.com](https://unique-skill-apps.com/) | `index.html` |
| ゲーム紹介・サポート | [/langcrown/](https://unique-skill-apps.com/langcrown/) | `langcrown/index.html` |
| プライバシーポリシー | [/langcrown/privacy](https://unique-skill-apps.com/langcrown/privacy) | `langcrown/privacy.html` |
| 利用規約 | [/langcrown/terms](https://unique-skill-apps.com/langcrown/terms) | `langcrown/terms.html` |
| アカウント削除案内 | [/langcrown/account-deletion](https://unique-skill-apps.com/langcrown/account-deletion) | `langcrown/account-deletion.html` |

## ローカルで確認する

Node.js 20 以降と npm を使用します。追加パッケージのインストールは不要です。

```sh
npm run check
npm run build
npm run preview
```

[トップ](http://127.0.0.1:4173/) と [ゲーム紹介](http://127.0.0.1:4173/langcrown/) をブラウザで確認します。終了は Ctrl+C です。編集中は `npm run dev` でソースを直接配信できます。両方のサーバーは既定で同じポートを使用します。

## 編集と公開

- 会社トップのスタイル、問い合わせ用のスクリプト、画像は `styles.css`、`script.js`、`assets/` にあります。
- ゲーム関連のファイルは `langcrown/` 以下にあります。追加したページや素材は `scripts/langcrown-files.mjs` の配信リストにも追加してください。
- `_headers` でセキュリティとキャッシュの設定を管理します。拡張子のないページのURLはプレビューサーバーでも利用できます。
- Cloudflare Pages は Direct Upload 方式です。GitHub へのプッシュで本番の配信内容は変わりません。新規チェックアウトでビルドし、`dist/` の中身だけを既存の Pages プロジェクトに配置します。ZIP の直下に `index.html` と `_headers` があることを確認してください。
- 配信後は上記5ページの表示、画像、リンク、問い合わせ窓口、スマートフォンでのレイアウトを確認します。

ゲーム本体と API は別サービスです。認証情報、署名鍵、利用者のデータはこのリポジトリで扱いません。
