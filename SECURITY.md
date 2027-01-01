# 🔐 セキュリティポリシー

![aurorasauce 説明画像：オーロラ色の鍋と幾何学図形](assets/aurorasauce-docs.jpg)

[日本語](SECURITY.md) | [English](SECURITY.en.md)

## 📌 脆弱性の報告方法

脆弱性の詳細を公開 Issue に投稿せず、本物のトークンや秘密値を報告へ含めないでください。このリポジトリでは GitHub の非公開脆弱性報告が無効です。拡張機能の問題も、本体リポジトリの非公開報告フォームへ対象リポジトリ名を明記してお送りください。

| 優先度 | 報告手段 | 手順 |
|---|---|---|
| 1（推奨） | 本体リポジトリの非公開脆弱性報告 | [`aurora-sauce/aurorasauce` の報告フォーム](https://github.com/aurora-sauce/aurorasauce/security/advisories/new) から非公開で報告し、対象を `aurora-sauce/vscode-aurorasauce` と明記 |
| 2（代替） | 連絡窓口のみ尋ねる Issue | フォームが利用できない場合、詳細を書かず非公開の連絡経路だけを尋ねる Issue を作成 |

## 🛡️ 対象範囲

| 対象 | 内容 |
|---|---|
| 拡張機能 | `aurora-sauce/vscode-aurorasauce` における秘密値の漏洩、意図しない外部送信・接続、細工した入力によるクラッシュやコード実行につながる問題 |
| 言語本体 | 本体側の問題は [`aurora-sauce/aurorasauce` のセキュリティポリシー](https://github.com/aurora-sauce/aurorasauce/blob/main/SECURITY.md) を確認してください |

## ⏱️ 対応方針

小さな個人プロジェクトのため、確認・対応には時間がかかる場合があります。確認できた問題は、可能な範囲で次回のリリースへ取り込みます。
