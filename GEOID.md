# 全国ジオイド格子データ

[国土地理院](https://www.gsi.go.jp/buturisokuchi/grageo_reference.html)の成果を基にした [OSGeo PROJ-data](https://cdn.proj.org/jp_gsi_README.txt) を [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) に従って使用しました。各番号は元の加工データに対する国土地理院長の使用承認番号です。このアプリの承認や推奨を示すものではありません。

- [jp_gsi_gsigeo2011.tif](https://cdn.proj.org/jp_gsi_gsigeo2011.tif)　日本のジオイド2011 Ver.2.1、R 2JHs 501。162,782点。欠測格子とVer.2.2で追加された硫黄島周辺は含みません。
- [jp_gsi_jpgeo2024.tif](https://cdn.proj.org/jp_gsi_jpgeo2024.tif)　ジオイド2024日本とその周辺、R 7JHs 5。3,363,701点。基準面補正量は含みません。

両モデルの全格子値を0.0001 m単位の符号付き整数に戻し、北から南、西から東の順で差分圧縮しました。欠測格子は明示的に区別しています。データのライセンスは CC BY 4.0 です。ジオイド高は緯度1分、経度1.5分の格子の四隅から双一次補間します。

格子ファイル `japan-5e110f89184b.bin` の SHA-256 は `5e110f89184bf5c31620389332585eac8fa62fa4a9fe23c22d3ecb58e17235d4` です。
