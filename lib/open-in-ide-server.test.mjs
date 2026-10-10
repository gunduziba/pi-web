import assert from "node:assert/strict";
import test from "node:test";
import { createJiti } from "jiti";

const jiti = createJiti(import.meta.url);
const { buildIdeArguments, resolveIdeBinary } = await jiti.import("./open-in-ide-server.ts");

test("buildIdeArguments: 单纯文件路径", () => {
  const args = buildIdeArguments("/path/to/File.ts");
  assert.deepEqual(args, ["/path/to/File.ts"]);
});

test("buildIdeArguments: 带有行号", () => {
  const args = buildIdeArguments("/path/to/File.ts", 42);
  assert.deepEqual(args, ["--line", "42", "/path/to/File.ts"]);
});

test("buildIdeArguments: 带有行号和列号", () => {
  const args = buildIdeArguments("/path/to/File.ts", 42, 10);
  assert.deepEqual(args, ["--line", "42", "--column", "10", "/path/to/File.ts"]);
});

test("resolveIdeBinary: 在 macOS 上能探测到存在的二进制或返回字符串/空", () => {
  const bin = resolveIdeBinary();
  if (process.platform === "darwin") {
    // 若系统已安装 IntelliJ IDEA，应返回对应路径
    if (bin !== null) {
      assert.match(bin, /IntelliJ IDEA.*\/Contents\/MacOS\/idea/);
    }
  }
});
