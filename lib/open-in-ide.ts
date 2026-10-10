/**
 * 前端调用在 IntelliJ IDEA 中打开文件的公共工具函数
 */

export interface OpenInIdeOptions {
  line?: number;
  column?: number;
  cwd?: string;
}

export interface OpenInIdeResult {
  ok: boolean;
  message: string;
}

/**
 * 请求后端在 IntelliJ IDEA 中打开指定路径的文件
 * @param filePath 文件路径（绝对路径或相对于 cwd 的相对路径）
 * @param options 可选配置（行号、列号、工作目录）
 */
export async function openFileInIde(
  filePath: string,
  options?: OpenInIdeOptions,
): Promise<OpenInIdeResult> {
  const targetPath = filePath.trim();
  if (!targetPath) {
    return { ok: false, message: "文件路径不能为空" };
  }

  try {
    const res = await fetch("/api/open-in-ide", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: targetPath,
        line: options?.line,
        column: options?.column,
        cwd: options?.cwd,
      }),
    });

    const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
    if (!res.ok || !data.ok) {
      const errorMsg = data.error || data.message || `打开失败 (HTTP ${res.status})`;
      return { ok: false, message: errorMsg };
    }

    return { ok: true, message: data.message || "已在 IntelliJ IDEA 中打开" };
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return { ok: false, message: `网络错误: ${errorMsg}` };
  }
}
