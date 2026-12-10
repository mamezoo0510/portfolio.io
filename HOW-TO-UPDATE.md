# 作品の追加・更新のしかた

## 管理画面から（ふだんはこちら）

1. https://app.pagescms.org を開いて GitHub でログイン
2. portfolio.io を選ぶ
3. 左の「作品」→「Add an entry」で新しい作品を追加
4. 項目を入れて「Save」。1〜2分でサイトに反映されます

| 項目 | 入れるもの |
|---|---|
| 番号 | 作品ページのURLとファイル名になる数字（例：20260215）。ほかとかぶらなければOK |
| 日付（並び順用） | 並べる順番のためだけの日付。サイトには出ない。新しいほど上 |
| 年 | 2026 など |
| タイトル | 作品名 |
| カテゴリ | MUSIC VIDEO / CM / DOCUMENTARY / ARTWORK / CG / PHOTO |
| タイトルのリンク | なくてもOK。入れると、作品ページのタイトルを押したときに別タブでそのページが開く |
| YouTubeのURL | 普通のURLでOK。動画がなければ空 |
| サムネイル | 一覧と GALL3RY に出る画像（16:9 がきれい） |
| 作品の画像 | 作品ページに並べるスチル。何枚でも |
| クレジット | 「MUSIC by 〇〇」などを1行ずつ |

GALL3RY の絞り込みボタンは、作品があるカテゴリだけ自動で出ます。

## ジャンル（カテゴリ）を増やすとき

2つのファイルに、同じジャンルを1行ずつ足します（GitHub のサイト上で編集してOK）。

1. `_config.yml` の `work_types:` の下に足す
   ```yaml
     - value: LIVE        # 中で使う名前（英大文字・スペースなし）
       label: LIVE        # 画面に出る名前
   ```
2. `.pages.yml` のカテゴリ（`name: type`）の `values:` の下に、同じものを足す
   ```yaml
               - { value: LIVE, label: LIVE }
   ```

`value` は2つのファイルでまったく同じにしてください。足したあとは、管理画面のカテゴリでそのジャンルが選べるようになり、
GALL3RY のボタンは、そのジャンルの作品が1つ以上あると自動で出ます。

## ファイルを直接書く場合

`_works` フォルダに `番号.md` を作ります（例：`20270101.md`）。

```
---
order: 20270101
year: 2027
sort_date: 2027-01-01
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
