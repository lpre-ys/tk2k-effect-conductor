import { parser, tk2k } from "tk2k-clipdata";
import parseAnimeInfo from "./parseAnimeInfo";

// [項目番号, 長さ, ...値]
const TITLE = [1, 4, 0x8c, 0x95, 0x8c, 0x82]; // 剣撃
const MATERIAL = [2, 3, 0x61, 0x62, 0x63]; // abc
const EFFECT = [6, 3, 1, 1, 0];
const TARGET = [9, 1, 1];
const Y_LINE = [10, 1, 2];

const parse = (...fields) =>
  // 先頭8バイトはヘッダ、末尾の0は終端
  parseAnimeInfo(
    parser.parseRaw([0, 0, 0, 0, 1, 0, 0, 0, ...fields.flat(), 0], tk2k.ANIME)
  );

const full = {
  title: "剣撃",
  material: "abc",
  target: 1,
  yLine: 2,
  rawEffect: [1, 1, 0],
};

describe("parseAnimeInfo", () => {
  test("全項目が揃っている場合、そのまま読み込む", () => {
    expect(parse(TITLE, MATERIAL, EFFECT, TARGET, Y_LINE)).toEqual(full);
  });

  test.each([
    ["title", [MATERIAL, EFFECT, TARGET, Y_LINE], ""],
    ["material", [TITLE, EFFECT, TARGET, Y_LINE], ""],
    ["rawEffect", [TITLE, MATERIAL, TARGET, Y_LINE], false],
    ["target", [TITLE, MATERIAL, EFFECT, Y_LINE], 0],
    ["yLine", [TITLE, MATERIAL, EFFECT, TARGET], 1],
  ])("%s が省略されている場合、省略時の値になる", (key, fields, expected) => {
    expect(parse(...fields)).toEqual({ ...full, [key]: expected });
  });

  test("全項目が省略されている場合、すべて省略時の値になる", () => {
    expect(parse()).toEqual({
      title: "",
      material: "",
      target: 0,
      yLine: 1,
      rawEffect: false,
    });
  });
});
