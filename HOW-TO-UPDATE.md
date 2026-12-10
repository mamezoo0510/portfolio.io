# 作品の追加・更新のしかた

## 管理画面から（ふだんはこちら）

1. https://app.pagescms.org を開いて GitHub でログイン
2. portfolio.io を選ぶ
3. 左の「作品」→「Add an entry」で新しい作品を追加
4. 項目を入れて「Save」。1〜2分でサイトに反映されます

| 項目 | 入れるもの |
|---|---|
| 番号 | 公開日の8桁（例：20260215）。大きいほど上に並ぶ。作品ページのURLにもなる |
| 年 | 2026 など |
| タイトル | 作品名 |
| カテゴリ | MUSIC VIDEO / CM / DOCUMENTARY / ARTWORK / CG / PHOTO |
| YouTubeのURL | 普通のURLでOK。動画がなければ空 |
| サムネイル | 一覧と GALL3RY に出る画像（16:9 がきれい） |
| 作品の画像 | 作品ページに並べるスチル。何枚でも |
| クレジット | 「MUSIC by 〇〇」などを1行ずつ |

GALL3RY の絞り込みボタンは、作品があるカテゴリだけ自動で出ます。

## ファイルを直接書く場合

`_works` フォルダに `番号.md` を作ります（例：`20270101.md`）。

```
---
order: 20270101
year: 2027
title: "作品名"
type: MUSICVIDEO
youtube: "https://www.youtube.com/watch?v=xxxx"
thumbnail: /thumbs/20270101_thumbs.jpg
images:
  - /works/20270101/20270101_001.jpg
credits:
  - "MUSIC by 〇〇"
  - "VIDEO by n3v3r3ndingstory"
---
```
