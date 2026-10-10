"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import { openFileInIde } from "@/lib/open-in-ide";
import { useI18n } from "@/hooks/useI18n";

export function IdeaIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <rect width="16" height="16" rx="3" fill="#24292e" />
      <path d="M2 14L3.5 4.5L14 2L12.5 11.5L2 14Z" fill="#3592C4" />
      <path d="M14 2L7 6.5L14 14V2Z" fill="#FC801D" />
      <path d="M2 2L10.5 3L6 14L2 14V2Z" fill="#F83B40" />
      <rect x="2.5" y="2.5" width="11" height="11" rx="2" fill="#000000" />
      <rect x="3.8" y="11.5" width="3.6" height="1.2" fill="#FFFFFF" />
      <text x="3.3" y="9.5" fill="#FFFFFF" fontSize="7" fontWeight="bold" fontFamily="var(--font-mono), monospace">IJ</text>
    </svg>
  );
}

interface OpenInIdeButtonProps {
  filePath: string;
  line?: number;
  column?: number;
  cwd?: string;
  size?: "sm" | "md";
  iconSize?: number;
  showLabel?: boolean;
  className?: string;
  style?: CSSProperties;
}

const RESET_SUCCESS_DELAY_MS = 1500;
const RESET_ERROR_DELAY_MS = 3000;

/**
 * 通用在 IntelliJ IDEA 中打开文件的按钮组件
 */
export function OpenInIdeButton({
  filePath,
  line,
  column,
  cwd,
  size = "sm",
  iconSize,
  showLabel = false,
  className,
  style,
}: OpenInIdeButtonProps) {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleClick = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (status === "loading") return;

    setStatus("loading");
    setErrorMessage(null);

    const res = await openFileInIde(filePath, { line, column, cwd });
    if (res.ok) {
      setStatus("success");
      setTimeout(() => setStatus("idle"), RESET_SUCCESS_DELAY_MS);
    } else {
      setStatus("error");
      setErrorMessage(res.message);
      setTimeout(() => {
        setStatus("idle");
        setErrorMessage(null);
      }, RESET_ERROR_DELAY_MS);
    }
  };

  const isSmall = size === "sm";
  const height = isSmall ? 22 : 26;
  const padding = isSmall ? "0 6px" : "0 8px";
  const effectiveIconSize = iconSize ?? (isSmall ? 15 : 18);

  const defaultTitle = t("files.openInIde");
  const successTitle = t("files.openInIdeSuccess");
  const title = errorMessage || (status === "success" ? successTitle : defaultTitle);

  return (
    <button
      type="button"
      onClick={handleClick}
      title={title}
      aria-label={title}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        padding,
        height,
        background:
          status === "success"
            ? "rgba(34, 197, 94, 0.16)"
            : status === "error"
              ? "rgba(239, 68, 68, 0.16)"
              : "var(--bg-panel)",
        border: `1px solid ${
          status === "success"
            ? "#22c55e"
            : status === "error"
              ? "#ef4444"
              : "var(--border)"
        }`,
        borderRadius: 4,
        color:
          status === "success"
            ? "#22c55e"
            : status === "error"
              ? "#ef4444"
              : "var(--text-muted)",
        cursor: "pointer",
        fontSize: 11,
        fontWeight: 600,
        whiteSpace: "nowrap",
        userSelect: "none",
        transition: "background 0.15s ease, border-color 0.15s ease, color 0.15s ease",
        ...style,
      }}
    >
      {status === "success" ? (
        <svg
          width={effectiveIconSize}
          height={effectiveIconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : status === "loading" ? (
        <svg
          width={effectiveIconSize}
          height={effectiveIconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={{ animation: "spin 1s linear infinite" }}
          aria-hidden="true"
        >
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
        </svg>
      ) : (
        <IdeaIcon size={effectiveIconSize} />
      )}
      {showLabel && (
        <span style={{ fontSize: 11, lineHeight: 1 }}>
          {status === "success" ? "已打开" : "IDEA"}
        </span>
      )}
    </button>
  );
}
