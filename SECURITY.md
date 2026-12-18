# セキュリティ対策（DigiRep サイト）

本サイトに施しているセキュリティ対策の一覧です。

## お支払いについて

- **サイト上では決済を行いません**（2026-12-18 に Stripe の決済の仕組みを外しました）。お支払いは、ご契約後の請求書と銀行振込です。カード番号などの決済情報を、このサイトは受け取りません。
- シミュレーションの金額は `src/lib/pricing.ts` で計算する目安です。

## API の堅牢化

- **共有トークンの認証（`/api/publish-chains`）**：`src/lib/api-guard.ts` で、レート制限・認証失敗が続いたときの一時遮断・定時間のトークン照合・本文サイズの上限を行う。
- **フォームの受付（`/api/apply`・`/api/lead`・`/api/survey`）**：入力の検証と、IP ごとのレート制限。
- **エラー秘匿**：内部エラーの詳細はクライアントへ返さない（情報漏えい防止）。

## HTTP セキュリティヘッダ（`next.config.ts`）

- **Content-Security-Policy**：自己ホストと、計測タグの送信先だけを許可。`frame-ancestors 'none'`、`object-src 'none'`、`upgrade-insecure-requests`。
- **Strict-Transport-Security (HSTS)**：`max-age=2y; includeSubDomains; preload`。
- **X-Content-Type-Options: nosniff** / **X-Frame-Options: DENY**（クリックジャッキング防止）。
- **Referrer-Policy: strict-origin-when-cross-origin** / **Permissions-Policy**（カメラ・マイク・位置情報を無効）。
- **Cross-Origin-Opener-Policy: same-origin** / `X-Powered-By` 非表示。

## シークレット管理

- `.env.local`（実値・**Git 管理外**）と `.env.example`（テンプレートのみコミット）を分離。
- `.gitignore` で `.env*` を除外、`!.env.example` のみ例外。
- API キー・共有トークン（`RESEND_API_KEY`・`STUDIO_API_TOKEN` など）は**絶対にコミット／共有しない**。

## 運用上の推奨（次のステップ）

1. **依存パッケージの定期更新**：`npm audit` を CI に組み込み、既知脆弱性を継続監視。
2. （任意・さらに強化）CSP を nonce 方式に、レート制限を分散ストアに、WAF / Cloudflare 等のエッジ防御を併用。
