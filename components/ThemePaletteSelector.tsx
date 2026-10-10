"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/hooks/useI18n";
import { useThemePalette } from "@/hooks/useThemePalette";
import { DSH_THEMES } from "@/lib/dsh-themes";

export function ThemePaletteSelector({ isDark }: { isDark: boolean }) {
  const { t } = useI18n();
  const { palette, setPalette } = useThemePalette();
  const [filterQuery, setFilterQuery] = useState("");

  const filteredThemes = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return DSH_THEMES;
    return DSH_THEMES.filter(
      (item) =>
        item.nameZh.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.descZh.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
  }, [filterQuery]);

  return (
    <div className="settings-palette-container">
      <div className="settings-palette-filter-bar">
        <div className="settings-palette-search">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder={t("settings.themeSearchPlaceholder")}
          />
          {filterQuery && (
            <button
              type="button"
              onClick={() => setFilterQuery("")}
              className="settings-palette-search-clear"
              title="Clear"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div role="radiogroup" aria-label={t("settings.themePalette")} className="settings-palette-grid">
        {filteredThemes.map((theme) => {
          const isSelected = palette === theme.id;
          const currentSwatches = isDark ? theme.swatch.dark : theme.swatch.light;
          return (
            <button
              key={theme.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setPalette(theme.id)}
              className={`settings-palette-card ${isSelected ? "is-selected" : ""}`}
              title={`${theme.nameZh} (${theme.name}) - ${theme.descZh}`}
            >
              <div className="settings-palette-swatch-row">
                {currentSwatches.map((color, idx) => (
                  <span
                    key={idx}
                    className={`settings-palette-swatch-dot swatch-pos-${idx}`}
                    data-color={color}
                    ref={(el) => {
                      if (el) el.style.setProperty("--swatch-color", color);
                    }}
                  />
                ))}
              </div>
              <div className="settings-palette-card-content">
                <div className="settings-palette-card-title">
                  <span className="settings-palette-name-zh">{theme.nameZh}</span>
                  <span className="settings-palette-name-en">{theme.name}</span>
                </div>
                <div className="settings-palette-desc">{theme.descZh}</div>
              </div>
              {isSelected && (
                <div className="settings-palette-check">
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="2.5 6 4.8 8.5 9.5 3.5" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
