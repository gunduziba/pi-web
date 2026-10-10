import assert from "node:assert/strict";
import test from "node:test";
import { createJiti } from "jiti";

const jiti = createJiti(import.meta.url, {
  tsconfigPaths: true,
});
const { DEFAULT_THEME_ID } = await jiti.import("../lib/dsh-themes.ts");
const { applyDomPalette } = await jiti.import("./useThemePalette.ts");

test("applyDomPalette handles root element attributes safely", () => {
  // Mock document object for Node environment
  const attributes = new Map();
  const classList = new Set();

  global.document = {
    documentElement: {
      classList: {
        contains: (cls) => classList.has(cls),
      },
      setAttribute: (key, val) => attributes.set(key, val),
      removeAttribute: (key) => attributes.delete(key),
    },
  };

  // 1. 设置为默认主题时，移除 data-dsh-theme 和 data-ds-dark-theme
  applyDomPalette(DEFAULT_THEME_ID);
  assert.equal(attributes.has("data-dsh-theme"), false);
  assert.equal(attributes.has("data-ds-dark-theme"), false);

  // 2. 设置为 ocean 主题，且为浅色模式
  applyDomPalette("ocean");
  assert.equal(attributes.get("data-dsh-theme"), "ocean");
  assert.equal(attributes.has("data-ds-dark-theme"), false);

  // 3. 设置为 ocean 主题，且当前为深色模式
  classList.add("dark");
  applyDomPalette("ocean");
  assert.equal(attributes.get("data-dsh-theme"), "ocean");
  assert.equal(attributes.get("data-ds-dark-theme"), "");

  // 4. 重置回 default 主题
  applyDomPalette(DEFAULT_THEME_ID);
  assert.equal(attributes.has("data-dsh-theme"), false);
  assert.equal(attributes.has("data-ds-dark-theme"), false);

  // 清理全局 mock
  delete global.document;
});
