# 🔐 セキュリティポリシー

![aurorasauce 説明画像：オーロラ色の鍋と幾何学図形](assets/aurorasauce-docs.jpg)

[日本語](SECURITY.md) | [English](SECURITY.en.md)

## 📌 脆弱性の報告方法

セキュリティの問題は公開イシューへ投稿せず、次の手順で非公開に報告してください。本物のトークンや秘密値は絶対に含めないでください。

| 優先度 | 報告手段 | 手順 |
|---|---|---|
| 1（推奨） | GitHub 非公開脆弱性報告 | リポジトリの **Security** タブ → **Report a vulnerability** |
| 2（代替） | 連絡窓口のみ尋ねる Issue | 詳細を書かず、非公開の連絡方法だけを尋ねる Issue を作成 |

## 🛡️ 対象範囲

| 対象 | 内容 |
|---|---|
| 対象内 | 秘密値の漏洩、意図しない外部送信・接続、細工した入力によるクラッシュや任意コード実行につながる問題（`aurora-sauce/vscode-aurorasauce`） |
| 言語本体 | 本体側の問題は [`aurora-sauce/aurorasauce` のセキュリティポリシー](https://github.com/aurora-sauce/aurorasauce/blob/main/SECURITY.md) を確認してください |

## ⏱️ 対応方針

小さな個人プロジェクトのため、確認・対応には時間がかかる場合があります。修正は可能な範囲で次回のリリースへ取り込みます。
