/**
 * 主题元信息与窗口着色同步工具
 * 负责在深色/浅色模式及主题皮肤切换时，将顶栏背景色同步至 `<meta name="theme-color">` 与 `color-scheme`，
 * 彻底解决 Chrome 桌面应用（PWA）及浏览器在深色模式下顶部标题栏与边框显示为白色的问题。
 */

/** 默认深色顶栏兜底颜色（Catppuccin base panel） */
export const DEFAULT_DARK_THEME_COLOR = "#1e1e2e";

/** 默认浅色顶栏兜底颜色 */
export const DEFAULT_LIGHT_THEME_COLOR = "#f5f5f5";

/**
 * 获取当前根节点计算出的顶栏背景色
 */
export function resolveThemeBarColor(root: HTMLElement, isDark: boolean): string {
  try {
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
      const computed = window.getComputedStyle(root);
      const panelColor = computed.getPropertyValue("--bg-panel").trim();
      if (panelColor && panelColor !== "transparent") {
        return panelColor;
      }
      const bgColor = computed.getPropertyValue("--bg").trim();
      if (bgColor && bgColor !== "transparent") {
        return bgColor;
      }
    }
  } catch {
    // 忽略样式读取异常，使用兜底值
  }

  return isDark ? DEFAULT_DARK_THEME_COLOR : DEFAULT_LIGHT_THEME_COLOR;
}

/**
 * 同步 `<meta name="theme-color">` 及根元素 `colorScheme`
 * 移除 media 查询限制，确保操作系统处于浅色外观时，页面内的深色模式也能强制接管 Chrome 应用窗口标题栏颜色。
 */
export function syncThemeColorMeta(): void {
  if (typeof document === "undefined" || !document.documentElement) {
    return;
  }

  const root = document.documentElement;
  const isDark = root.classList && typeof root.classList.contains === "function"
    ? root.classList.contains("dark")
    : false;
  const color = resolveThemeBarColor(root, isDark);

  // 1. 同步 CSS colorScheme 属性
  if (root.style) {
    root.style.colorScheme = isDark ? "dark" : "light";
  }

  // 2. 查找所有现存的 theme-color meta 标签
  if (typeof document.querySelectorAll === "function") {
    const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
    if (metas.length > 0) {
      metas.forEach((meta) => {
        if (typeof meta.removeAttribute === "function") {
          meta.removeAttribute("media");
        }
        if (typeof meta.setAttribute === "function") {
          meta.setAttribute("content", color);
        }
      });
      return;
    }
  }

  // 3. 若不存在则在 head 中注入
  if (document.head && typeof document.createElement === "function" && typeof document.head.appendChild === "function") {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    meta.setAttribute("content", color);
    document.head.appendChild(meta);
  }
}
