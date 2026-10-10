import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

/** 默认的 macOS IntelliJ IDEA 候选安装路径 */
const MACOS_IDEA_BINARIES = [
  "/Applications/IntelliJ IDEA.app/Contents/MacOS/idea",
  "/Applications/IntelliJ IDEA Ultimate.app/Contents/MacOS/idea",
  "/Applications/IntelliJ IDEA CE.app/Contents/MacOS/idea",
  "/Applications/IntelliJ IDEA Community Edition.app/Contents/MacOS/idea",
] as const;

/** 进程执行最大超时毫秒数 */
const EXEC_TIMEOUT_MS = 10000;

/**
 * 探测当前系统中 IntelliJ IDEA 的可执行文件绝对路径
 */
export function resolveIdeBinary(): string | null {
  // 1. 优先读取自定义环境变量
  const customPath = process.env.IDEA_PATH?.trim();
  if (customPath && fs.existsSync(customPath)) {
    return customPath;
  }

  // 2. macOS 平台默认路径探测
  if (process.platform === "darwin") {
    for (const binPath of MACOS_IDEA_BINARIES) {
      if (fs.existsSync(binPath)) {
        return binPath;
      }
    }
  }

  return null;
}

/**
 * 构建启动 IDEA 打开指定文件的参数列表
 * @param filePath 文件绝对路径
 * @param line 目标行号（可选）
 * @param column 目标列号（可选）
 */
export function buildIdeArguments(
  filePath: string,
  line?: number,
  column?: number,
): string[] {
  const args: string[] = [];

  if (typeof line === "number" && line > 0) {
    args.push("--line", String(Math.floor(line)));
    if (typeof column === "number" && column > 0) {
      args.push("--column", String(Math.floor(column)));
    }
  }

  args.push(filePath);
  return args;
}

/**
 * 将已运行的 IntelliJ IDEA 窗口唤醒至最前台聚焦（仅 macOS 平台）
 */
export function activateIdeWindow(): void {
  if (process.platform !== "darwin") return;

  execFile("open", ["-a", "IntelliJ IDEA"], { timeout: EXEC_TIMEOUT_MS }, () => {
    // 忽略聚焦唤醒的静默错误
  });
}

/**
 * 执行系统命令打开文件并唤醒 IntelliJ IDEA
 */
export async function launchIde(
  filePath: string,
  line?: number,
  column?: number,
): Promise<{ ok: boolean; message: string; command?: string }> {
  // 1. macOS 平台首选 open -a，可瞬间返回、无多余控制台挂起且原生激活聚焦窗口
  if (process.platform === "darwin") {
    const appName = process.env.IDEA_APP_NAME?.trim() || "IntelliJ IDEA";
    const args: string[] = ["-a", appName];
    if (typeof line === "number" && line > 0) {
      args.push("--args", "--line", String(Math.floor(line)));
      if (typeof column === "number" && column > 0) {
        args.push("--column", String(Math.floor(column)));
      }
      args.push(filePath);
    } else {
      args.push(filePath);
    }

    return new Promise((resolve) => {
      execFile("open", args, { timeout: EXEC_TIMEOUT_MS }, (err) => {
        if (!err) {
          resolve({ ok: true, message: "已在 IntelliJ IDEA 中打开", command: `open ${args.join(" ")}` });
          return;
        }

        // 若 open -a 失败，尝试探测二进制执行档
        const resolvedBin = resolveIdeBinary();
        if (resolvedBin) {
          const binArgs = buildIdeArguments(filePath, line, column);
          execFile(resolvedBin, binArgs, { timeout: EXEC_TIMEOUT_MS }, (binErr) => {
            if (binErr) {
              resolve({ ok: false, message: `调用 IDEA 失败: ${binErr.message}` });
            } else {
              activateIdeWindow();
              resolve({ ok: true, message: "已在 IntelliJ IDEA 中打开", command: resolvedBin });
            }
          });
        } else {
          resolve({ ok: false, message: `打开 IDEA 失败: ${err.message}` });
        }
      });
    });
  }

  // 2. Linux / Windows 平台：使用二进制文件或命令行调用
  const resolvedBin = resolveIdeBinary() || "idea";
  const args = buildIdeArguments(filePath, line, column);
  return new Promise((resolve) => {
    execFile(resolvedBin, args, { timeout: EXEC_TIMEOUT_MS }, (err) => {
      if (err) {
        resolve({ ok: false, message: `调用 IDEA 失败: ${err.message}`, command: resolvedBin });
        return;
      }
      resolve({ ok: true, message: "已在 IntelliJ IDEA 中打开", command: resolvedBin });
    });
  });
}
