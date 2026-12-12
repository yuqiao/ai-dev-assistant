import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const entry = fileURLToPath(new URL("../src/cli.ts", import.meta.url));

function run(...args: string[]) {
  const result = spawnSync(process.execPath, [entry, ...args], { encoding: "utf8" });
  assert.ifError(result.error);
  return result;
}

for (const args of [[], ["-h"], ["--help"]]) {
  test(`dev ${args.join(" ") || "（无参数）"} 在 stdout 显示帮助`, () => {
    const { status, stdout, stderr } = run(...args);
    assert.equal(status, 0);
    assert.match(stdout, /AI Dev Assistant/);
    assert.match(stdout, /--help/);
    assert.equal(stderr, "");
  });
}

test("未知命令通过 stderr 提示用法，退出码为 2", () => {
  const { status, stdout, stderr } = run("unknown");
  assert.equal(status, 2);
  assert.equal(stdout, "");
  assert.match(stderr, /dev --help/);
});
