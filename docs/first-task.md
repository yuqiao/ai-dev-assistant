# 第一项实战 · 识别一行 JSONL 日志

目标是独立写一个能处理不可信输入的分类函数。先只处理一行文本，暂时不涉及文件读取、命令行参数或模型调用。

## 输入与输出

输入是原始字符串。输出限定为 `info`、`warn`、`error` 或 `invalid`。

- 有效记录必须是 JSON 对象。`level` 必须是小写的 `info`、`warn` 或 `error`，`message` 必须是字符串，允许空字符串。
- 忽略其他字段。空行、损坏的 JSON、缺失字段和不符合约定的值统一归为 `invalid`。
- 一条坏记录不能阻止后续处理。解析后的数据按 `unknown` 处理，避免用 `any` 或强制断言绕过检查。

## 独立验收

1. 阅读[六行合成样例](../tests/fixtures/sample.jsonl)，先选两行，写下预测和理由。
2. 在 `src/logs/classify.ts` 中实现分类，在 `tests/classify.test.ts` 中覆盖四类结果和一个样例之外的边界情况。
3. 运行 `pnpm check`，确认新测试执行并通过。初始化时的四个测试只覆盖 CLI 入口。
4. 解释一个编译器能发现的错误和一个必须在运行时发现的错误。再换一份陌生数据独立复测。

参考 [TypeScript Handbook · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)。下一步见[路线图](roadmap.md)。
