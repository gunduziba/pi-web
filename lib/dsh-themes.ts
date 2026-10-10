export interface ThemeSwatch {
  light: string[];
  dark: string[];
}

export interface DshThemeItem {
  id: string;
  name: string;
  nameZh: string;
  descZh: string;
  desc?: string;
  tags: string[];
  swatch: ThemeSwatch;
}

export const DSH_THEMES: DshThemeItem[] = [
  {
    "id": "default",
    "name": "Catppuccin",
    "nameZh": "官方默认",
    "descZh": "还原 DeepSeek Harness 原生外观（无皮肤）",
    "desc": "还原 DeepSeek Harness 原生外观（无皮肤）",
    "tags": [
      "classic",
      "default",
      "catppuccin",
      "terminal"
    ],
    "swatch": {
      "light": [
        "#ffffff",
        "#f5f5f5",
        "#2563eb",
        "#1a1a1a"
      ],
      "dark": [
        "#181825",
        "#1e1e2e",
        "#89b4fa",
        "#cdd6f4"
      ]
    }
  },
  {
    "id": "blue-fantasy",
    "name": "Blue Fantasy",
    "nameZh": "蓝色幻想",
    "descZh": "鲸鱼插画背景 · periwinkle 靛蓝调色板 · 半透明面板",
    "desc": "鲸鱼插画背景 · periwinkle 靛蓝调色板 · 半透明面板",
    "tags": [
      "classic",
      "blue",
      "periwinkle",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#e8ecf5",
        "#ffffff",
        "#4a5fa8",
        "#1d2539"
      ],
      "dark": [
        "#101624",
        "#1a2238",
        "#7f96d2",
        "#dbe2f2"
      ]
    }
  },
  {
    "id": "dragon-heir",
    "name": "Dragon Heir",
    "nameZh": "龙的传人",
    "descZh": "墨龙穿云 · 万里长城双主题 · 朱砂龙印",
    "desc": "墨龙穿云 · 万里长城双主题 · 朱砂龙印",
    "tags": [
      "classic",
      "chinese",
      "red",
      "gold",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#f4efe4",
        "#faf7f0",
        "#c3272b",
        "#262319"
      ],
      "dark": [
        "#12161f",
        "#1a2130",
        "#c8a24a",
        "#eef1f6"
      ]
    }
  },
  {
    "id": "harbor",
    "name": "Twilight Harbor",
    "nameZh": "夕港",
    "descZh": "暮光蓝港 · 日落橙辉 · 半透明夜色面板",
    "desc": "暮光蓝港 · 日落橙辉 · 半透明夜色面板",
    "tags": [
      "classic",
      "sunset",
      "orange",
      "navy",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#182038",
        "#12172a",
        "#ff9d5c",
        "#fff5ec"
      ],
      "dark": [
        "#141a2e",
        "#0b0f1d",
        "#ff9d5c",
        "#fff5ec"
      ]
    }
  },
  {
    "id": "miku",
    "name": "Hatsune Miku",
    "nameZh": "初音未来 · 电子歌姬",
    "descZh": "蓝紫双马尾 · 01 编号 · 音符波形 · 电子歌姬主题",
    "desc": "蓝紫双马尾 · 01 编号 · 音符波形 · 电子歌姬主题",
    "tags": [
      "classic",
      "anime",
      "cyan",
      "miku",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#eef5ff",
        "#ffffff",
        "#2e9bff",
        "#17302c"
      ],
      "dark": [
        "#0a1430",
        "#12244a",
        "#58a9ff",
        "#d6f1ec"
      ]
    }
  },
  {
    "id": "minecraft",
    "name": "Minecraft",
    "nameZh": "Minecraft 方块世界",
    "descZh": "动态全景天空盒 · 方块按钮 · 告示牌输入框",
    "desc": "动态全景天空盒 · 方块按钮 · 告示牌输入框",
    "tags": [
      "classic",
      "game",
      "pixel",
      "green",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#e8eadf",
        "#d9ddd1",
        "#5b8e32",
        "#1e261b"
      ],
      "dark": [
        "#18221b",
        "#212e24",
        "#7cbd4b",
        "#e7ead7"
      ]
    }
  },
  {
    "id": "qq98",
    "name": "QQ2008",
    "nameZh": "QQ2008 怀旧版",
    "descZh": "水晶蓝桌面 · 玻璃深蓝标题栏 · 戴围巾企鹅",
    "desc": "水晶蓝桌面 · 玻璃深蓝标题栏 · 戴围巾企鹅",
    "tags": [
      "classic",
      "retro",
      "nostalgia",
      "blue",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#f0f6fc",
        "#e4eef8",
        "#2b7cd9",
        "#17293c"
      ],
      "dark": [
        "#081a33",
        "#101c2b",
        "#6aa8f0",
        "#d8e6f4"
      ]
    }
  },
  {
    "id": "ths",
    "name": "Flush",
    "nameZh": "同花顺风格",
    "descZh": "品牌红标题栏 · 实时行情状态栏 · 灰蓝数据终端",
    "desc": "品牌红标题栏 · 实时行情状态栏 · 灰蓝数据终端",
    "tags": [
      "classic",
      "finance",
      "red",
      "stock",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#f5f7f9",
        "#ffffff",
        "#e60012",
        "#1f2733"
      ],
      "dark": [
        "#10151d",
        "#141a22",
        "#ff5a5a",
        "#e2e9f2"
      ]
    }
  },
  {
    "id": "trading",
    "name": "Trading Desk",
    "nameZh": "交易终端",
    "descZh": "实时行情跑马灯 · 长桥港美股行情 · 红涨绿跌",
    "desc": "实时行情跑马灯 · 长桥港美股行情 · 红涨绿跌",
    "tags": [
      "classic",
      "finance",
      "terminal",
      "dark",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#f5f7fa",
        "#ffffff",
        "#e02e3d",
        "#1b2431"
      ],
      "dark": [
        "#10151d",
        "#151b25",
        "#f23645",
        "#dbe2ec"
      ]
    }
  },
  {
    "id": "whale-song",
    "name": "Whale Song",
    "nameZh": "鲸吟",
    "descZh": "深海鲸语女神背景 · 冰蓝海洋调色板 · 金色细线点缀",
    "desc": "深海鲸语女神背景 · 冰蓝海洋调色板 · 金色细线点缀",
    "tags": [
      "classic",
      "ocean",
      "blue",
      "ice",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#d0e8f8",
        "#ffffff",
        "#4d8fd4",
        "#0a1e4a"
      ],
      "dark": [
        "#081a40",
        "#12244c",
        "#8ab4de",
        "#d8e5f5"
      ]
    }
  },
  {
    "id": "xp",
    "name": "Windows XP",
    "nameZh": "Windows XP (Luna)",
    "descZh": "Luna 蓝窗口条 · 绿色开始按钮 · Bliss 蓝天桌面",
    "desc": "Luna 蓝窗口条 · 绿色开始按钮 · Bliss 蓝天桌面",
    "tags": [
      "classic",
      "retro",
      "windows",
      "luna",
      "dsh-classic"
    ],
    "swatch": {
      "light": [
        "#ece9d8",
        "#ffffff",
        "#316ac5",
        "#000000"
      ],
      "dark": [
        "#0d0f12",
        "#15171b",
        "#6da8e8",
        "#e8eaed"
      ]
    }
  },
  {
    "id": "catppuccin",
    "name": "Catppuccin Latte/Mocha",
    "nameZh": "紫粉拿铁",
    "descZh": "紫粉奶油系 · GitHub 最流行配色 · Mocha/Latte 双形态",
    "desc": "紫粉奶油系 · GitHub 最流行配色 · Mocha/Latte 双形态",
    "tags": [
      "creative",
      "catppuccin",
      "purple",
      "popular"
    ],
    "swatch": {
      "light": [
        "#eff1f5",
        "#e6e9ef",
        "#1e66f5",
        "#4c4f69"
      ],
      "dark": [
        "#1e1e2e",
        "#181825",
        "#89b4fa",
        "#cdd6f4"
      ]
    }
  },
  {
    "id": "mint-fresh",
    "name": "Mint Fresh",
    "nameZh": "清新浅绿",
    "descZh": "薄荷绿清新风 · 白绿通透 · 亮暗双形态",
    "desc": "薄荷绿清新风 · 白绿通透 · 亮暗双形态",
    "tags": [
      "creative",
      "green",
      "mint",
      "fresh"
    ],
    "swatch": {
      "light": [
        "#f4faf6",
        "#ffffff",
        "#2fb47a",
        "#1d3a2c"
      ],
      "dark": [
        "#0c1512",
        "#121e19",
        "#3ddc97",
        "#d9f2e4"
      ]
    }
  },
  {
    "id": "cyber-neon",
    "name": "Cyber Neon",
    "nameZh": "赛博朋克",
    "descZh": "霓虹青紫赛博风 · 深空蓝黑 + 发光点缀 · 亮暗双形态",
    "desc": "霓虹青紫赛博风 · 深空蓝黑 + 发光点缀 · 亮暗双形态",
    "tags": [
      "creative",
      "cyberpunk",
      "neon",
      "purple",
      "cyan"
    ],
    "swatch": {
      "light": [
        "#f4f5fb",
        "#ffffff",
        "#8b5cf6",
        "#1c2140"
      ],
      "dark": [
        "#0a0e1f",
        "#10162c",
        "#22d3ee",
        "#e2e8ff"
      ]
    }
  },
  {
    "id": "apple-minimal",
    "name": "Apple Minimal",
    "nameZh": "苹果官网风",
    "descZh": "苹果极简通透风 · 大留白 + 柔和灰阶 · 亮暗双形态",
    "desc": "苹果极简通透风 · 大留白 + 柔和灰阶 · 亮暗双形态",
    "tags": [
      "creative",
      "apple",
      "minimal",
      "clean"
    ],
    "swatch": {
      "light": [
        "#f5f5f7",
        "#ffffff",
        "#0071e3",
        "#1d1d1f"
      ],
      "dark": [
        "#000000",
        "#1a1a1c",
        "#0a84ff",
        "#f5f5f7"
      ]
    }
  },
  {
    "id": "tokyo-night",
    "name": "Tokyo Night",
    "nameZh": "东京夜色",
    "descZh": "程序员霓虹经典 · 深蓝紫 + 蓝青点缀 · 亮暗双形态",
    "desc": "程序员霓虹经典 · 深蓝紫 + 蓝青点缀 · 亮暗双形态",
    "tags": [
      "creative",
      "tokyo",
      "night",
      "neon",
      "developer"
    ],
    "swatch": {
      "light": [
        "#e1e2e7",
        "#f0f1f5",
        "#2e7de9",
        "#343b58"
      ],
      "dark": [
        "#1a1b26",
        "#161622",
        "#7aa2f7",
        "#c0caf5"
      ]
    }
  },
  {
    "id": "nord",
    "name": "Nord",
    "nameZh": "北欧极地",
    "descZh": "极地冰蓝冷淡风 · 低饱和灰蓝 · 亮暗双形态",
    "desc": "极地冰蓝冷淡风 · 低饱和灰蓝 · 亮暗双形态",
    "tags": [
      "creative",
      "nord",
      "arctic",
      "blue",
      "minimal"
    ],
    "swatch": {
      "light": [
        "#e5e9f0",
        "#eceff4",
        "#5e81ac",
        "#2e3440"
      ],
      "dark": [
        "#2e3440",
        "#242933",
        "#88c0d0",
        "#eceff4"
      ]
    }
  },
  {
    "id": "codex",
    "name": "Codex",
    "nameZh": "Codex 深蓝",
    "descZh": "Codex AI 极简深空 · 黑底 + 蓝黑过渡渐变 · 磨砂毛玻璃面板 · 亮暗双形态",
    "desc": "Codex AI 极简深空 · 黑底 + 蓝黑过渡渐变 · 磨砂毛玻璃面板 · 亮暗双形态",
    "tags": [
      "creative",
      "codex",
      "blue",
      "space",
      "openai"
    ],
    "swatch": {
      "light": [
        "#f7f7f8",
        "#ffffff",
        "#339cff",
        "#171717"
      ],
      "dark": [
        "#141414",
        "#1c1c1c",
        "#339cff",
        "#ededed"
      ]
    }
  },
  {
    "id": "skin-ocean",
    "name": "Deep Ocean",
    "nameZh": "深海蓝",
    "descZh": "DeepSeek 品牌深海调 · 深蓝沉浸 · 暗色系",
    "desc": "DeepSeek 品牌深海调 · 深蓝沉浸 · 暗色系",
    "tags": [
      "dsh-skin",
      "ocean",
      "deepseek",
      "dark",
      "blue"
    ],
    "swatch": {
      "light": [
        "#0a101f",
        "#101a30",
        "#4d86f8",
        "#e9eef9"
      ],
      "dark": [
        "#0a101f",
        "#101a30",
        "#4d86f8",
        "#e9eef9"
      ]
    }
  },
  {
    "id": "skin-graphite",
    "name": "Graphite",
    "nameZh": "石墨灰",
    "descZh": "中性石墨灰 · 极简克制 · 暗色系",
    "desc": "中性石墨灰 · 极简克制 · 暗色系",
    "tags": [
      "dsh-skin",
      "graphite",
      "gray",
      "dark",
      "neutral"
    ],
    "swatch": {
      "light": [
        "#0f0f11",
        "#17171a",
        "#b9bdc8",
        "#ededf0"
      ],
      "dark": [
        "#0f0f11",
        "#17171a",
        "#b9bdc8",
        "#ededf0"
      ]
    }
  },
  {
    "id": "skin-forest",
    "name": "Deep Forest",
    "nameZh": "森林绿",
    "descZh": "森林绿 · 清新自然 · 暗色系",
    "desc": "森林绿 · 清新自然 · 暗色系",
    "tags": [
      "dsh-skin",
      "forest",
      "green",
      "nature",
      "dark"
    ],
    "swatch": {
      "light": [
        "#0a120d",
        "#101a13",
        "#34d37b",
        "#e7f5eb"
      ],
      "dark": [
        "#0a120d",
        "#101a13",
        "#34d37b",
        "#e7f5eb"
      ]
    }
  },
  {
    "id": "skin-sunset",
    "name": "Sunset Purple",
    "nameZh": "日落紫",
    "descZh": "日落紫 · 暖紫暮色 · 暗色系",
    "desc": "日落紫 · 暖紫暮色 · 暗色系",
    "tags": [
      "dsh-skin",
      "sunset",
      "purple",
      "twilight",
      "dark"
    ],
    "swatch": {
      "light": [
        "#150f1f",
        "#1d152b",
        "#c084fc",
        "#f4edfc"
      ],
      "dark": [
        "#150f1f",
        "#1d152b",
        "#c084fc",
        "#f4edfc"
      ]
    }
  },
  {
    "id": "skin-midnight",
    "name": "Midnight Black",
    "nameZh": "深夜黑",
    "descZh": "纯黑 OLED · 极简深邃 · 暗色系",
    "desc": "纯黑 OLED · 极简深邃 · 暗色系",
    "tags": [
      "dsh-skin",
      "black",
      "oled",
      "midnight",
      "dark"
    ],
    "swatch": {
      "light": [
        "#000000",
        "#0b0b0f",
        "#7c8cff",
        "#e8e8ee"
      ],
      "dark": [
        "#000000",
        "#0b0b0f",
        "#7c8cff",
        "#e8e8ee"
      ]
    }
  },
  {
    "id": "skin-paper",
    "name": "Warm Paper",
    "nameZh": "暖纸",
    "descZh": "暖纸米黄 · 护眼柔和 · 亮色系",
    "desc": "暖纸米黄 · 护眼柔和 · 亮色系",
    "tags": [
      "dsh-skin",
      "paper",
      "warm",
      "reading",
      "light"
    ],
    "swatch": {
      "light": [
        "#faf7f1",
        "#ffffff",
        "#b45309",
        "#2e2a22"
      ],
      "dark": [
        "#faf7f1",
        "#ffffff",
        "#b45309",
        "#2e2a22"
      ]
    }
  },
  {
    "id": "skin-sakura",
    "name": "Sakura Pink",
    "nameZh": "樱花粉",
    "descZh": "樱花粉 · 温柔治愈 · 亮色系",
    "desc": "樱花粉 · 温柔治愈 · 亮色系",
    "tags": [
      "dsh-skin",
      "sakura",
      "pink",
      "gentle",
      "light"
    ],
    "swatch": {
      "light": [
        "#fdf5f7",
        "#ffffff",
        "#db2777",
        "#3b2530"
      ],
      "dark": [
        "#fdf5f7",
        "#ffffff",
        "#db2777",
        "#3b2530"
      ]
    }
  }
];

export const DEFAULT_THEME_ID = "default";

export function getThemeById(themeId: string): DshThemeItem {
  const found = DSH_THEMES.find((item) => item.id === themeId);
  return found || DSH_THEMES[0];
}
