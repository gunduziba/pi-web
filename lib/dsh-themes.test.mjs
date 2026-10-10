import assert from "node:assert/strict";
import test from "node:test";
import { DSH_THEMES, DEFAULT_THEME_ID, getThemeById } from "./dsh-themes.ts";

test("exports standard theme list with default and 24 dsh-theme-center skins", () => {
  // 1 官方默认 + 24 款 dsh-theme-center 皮肤 = 25 款
  assert.equal(DSH_THEMES.length, 25);
  assert.equal(DSH_THEMES[0].id, DEFAULT_THEME_ID);
  assert.equal(DSH_THEMES[0].nameZh, "官方默认");

  // 验证 dsh-web-ui 经典皮肤存在
  const miku = getThemeById("miku");
  assert.equal(miku.name, "Hatsune Miku");
  assert.equal(miku.nameZh, "初音未来 · 电子歌姬");
  assert.equal(miku.swatch.light.length, 4);
  assert.equal(miku.swatch.dark.length, 4);

  const xp = getThemeById("xp");
  assert.equal(xp.name, "Windows XP");
  assert.equal(xp.nameZh, "Windows XP (Luna)");

  const ths = getThemeById("ths");
  assert.equal(ths.nameZh, "同花顺风格");

  const blueFantasy = getThemeById("blue-fantasy");
  assert.equal(blueFantasy.nameZh, "蓝色幻想");

  // 验证自研 7 款带氛围渐变皮肤存在
  const catppuccin = getThemeById("catppuccin");
  assert.equal(catppuccin.nameZh, "紫粉拿铁");

  const codex = getThemeById("codex");
  assert.equal(codex.nameZh, "Codex 深蓝");

  const cyberNeon = getThemeById("cyber-neon");
  assert.equal(cyberNeon.nameZh, "赛博朋克");

  // 验证 dsh-skin 精选皮肤存在
  const ocean = getThemeById("skin-ocean");
  assert.equal(ocean.nameZh, "深海蓝");

  const paper = getThemeById("skin-paper");
  assert.equal(paper.nameZh, "暖纸");

  // 回退机制
  const fallback = getThemeById("non-existent-theme-id");
  assert.equal(fallback.id, DEFAULT_THEME_ID);
});
