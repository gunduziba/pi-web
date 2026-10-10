import assert from "node:assert/strict";
import test from "node:test";
import { createJiti } from "jiti";

const jiti = createJiti(import.meta.url, {
  tsconfigPaths: true,
});
const {
  DEFAULT_DARK_THEME_COLOR,
  DEFAULT_LIGHT_THEME_COLOR,
  resolveThemeBarColor,
  syncThemeColorMeta,
} = await jiti.import("./theme-meta.ts");

test("resolveThemeBarColor returns default color when no computed style available", () => {
  const dummyElement = {};
  assert.equal(resolveThemeBarColor(dummyElement, true), DEFAULT_DARK_THEME_COLOR);
  assert.equal(resolveThemeBarColor(dummyElement, false), DEFAULT_LIGHT_THEME_COLOR);
});

test("resolveThemeBarColor extracts --bg-panel when getComputedStyle is present", () => {
  const dummyElement = {};
  global.window = {
    getComputedStyle: () => ({
      getPropertyValue: (prop) => (prop === "--bg-panel" ? " #123456 " : ""),
    }),
  };

  assert.equal(resolveThemeBarColor(dummyElement, true), "#123456");
  delete global.window;
});

test("syncThemeColorMeta updates existing meta tags and removes media constraint", () => {
  const metaLight = {
    name: "theme-color",
    media: "(prefers-color-scheme: light)",
    content: "#ffffff",
    hasAttribute: (attr) => attr === "media",
    removeAttribute: (attr) => {
      if (attr === "media") delete metaLight.media;
    },
    setAttribute: (attr, val) => {
      metaLight[attr] = val;
    },
  };

  const metaDark = {
    name: "theme-color",
    media: "(prefers-color-scheme: dark)",
    content: "#1a1a1a",
    hasAttribute: (attr) => attr === "media",
    removeAttribute: (attr) => {
      if (attr === "media") delete metaDark.media;
    },
    setAttribute: (attr, val) => {
      metaDark[attr] = val;
    },
  };

  const classList = new Set(["dark"]);
  const style = {};

  global.document = {
    documentElement: {
      classList: {
        contains: (cls) => classList.has(cls),
      },
      style,
    },
    querySelectorAll: (selector) => {
      if (selector === 'meta[name="theme-color"]') {
        return [metaLight, metaDark];
      }
      return [];
    },
  };

  // 执行深色模式同步
  syncThemeColorMeta();

  // 验证 colorScheme 被设置为 dark
  assert.equal(style.colorScheme, "dark");

  // 验证两枚 meta 的 media 限制被彻底移除，内容统一更新为深色
  assert.equal("media" in metaLight, false);
  assert.equal("media" in metaDark, false);
  assert.equal(metaLight.content, DEFAULT_DARK_THEME_COLOR);
  assert.equal(metaDark.content, DEFAULT_DARK_THEME_COLOR);

  // 切换为浅色模式再同步
  classList.delete("dark");
  syncThemeColorMeta();
  assert.equal(style.colorScheme, "light");
  assert.equal(metaLight.content, DEFAULT_LIGHT_THEME_COLOR);
  assert.equal(metaDark.content, DEFAULT_LIGHT_THEME_COLOR);

  delete global.document;
});

test("syncThemeColorMeta safely handles empty document or missing querySelectorAll", () => {
  // 无 document 时不抛异常
  delete global.document;
  assert.doesNotThrow(() => syncThemeColorMeta());

  // 极简 mock document（如 useThemePalette.test.mjs 场景）时不抛异常
  global.document = {
    documentElement: {
      classList: { contains: () => false },
      style: {},
    },
  };
  assert.doesNotThrow(() => syncThemeColorMeta());
  delete global.document;
});
