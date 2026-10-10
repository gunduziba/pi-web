import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { launchIde } from "@/lib/open-in-ide-server";

interface OpenInIdePayload {
  path?: string;
  line?: number;
  column?: number;
  cwd?: string;
}

/**
 * 规范化并解析目标文件的绝对路径
 */
function resolveTargetFilePath(rawPath: string, cwd?: string): string {
  const trimmed = rawPath.trim();
  if (path.isAbsolute(trimmed)) {
    return path.normalize(trimmed);
  }
  const baseDir = cwd && path.isAbsolute(cwd.trim()) ? cwd.trim() : process.cwd();
  return path.normalize(path.join(baseDir, trimmed));
}

/**
 * POST /api/open-in-ide
 * 在 IntelliJ IDEA 中打开指定文件，支持跳转到特定行
 */
export async function POST(request: NextRequest) {
  try {
    let body: OpenInIdePayload;
    try {
      body = (await request.json()) as OpenInIdePayload;
    } catch {
      return NextResponse.json({ ok: false, error: "请求体不是合法 JSON" }, { status: 400 });
    }

    const rawPath = typeof body.path === "string" ? body.path.trim() : "";
    if (!rawPath) {
      return NextResponse.json({ ok: false, error: "缺少必要参数: path" }, { status: 400 });
    }

    const absolutePath = resolveTargetFilePath(rawPath, body.cwd);
    if (!fs.existsSync(absolutePath)) {
      return NextResponse.json({ ok: false, error: `文件不存在: ${absolutePath}` }, { status: 404 });
    }

    const result = await launchIde(absolutePath, body.line, body.column);
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: result.message }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      path: absolutePath,
      line: body.line,
      message: result.message,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
