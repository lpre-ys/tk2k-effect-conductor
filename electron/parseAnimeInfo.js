const { parser } = require("tk2k-clipdata");

// ツクールのデータ仕様では、初期値の項目は省略されることがある。
// 省略された項目には、仕様上の「省略時の値」を使う。
const parseAnimeInfo = (data) => ({
  title: data.title ? parser.parseString(data.title.raw) : "",
  material: data.material ? parser.parseString(data.material.raw) : "",
  target: data.target ? parser.parseBer(data.target.raw) : 0,
  yLine: data.yLine ? parser.parseBer(data.yLine.raw) : 1,
  // アプリ内では、効果音・フラッシュ無しを false で表す
  rawEffect: data.effectList ? Array.from(data.effectList.raw) : false,
});

module.exports = parseAnimeInfo;
