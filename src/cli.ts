#!/usr/bin/env node

const help = `AI Dev Assistant · 个人开发助手

用法
  dev [选项]

选项
  -h, --help  显示帮助

当前版本仅提供命令行入口。日志分析是第一个开发任务。`;

const args = process.argv.slice(2);

if (args.length === 0 || (args.length === 1 && (args[0] === "-h" || args[0] === "--help"))) {
  console.log(help);
} else {
  console.error("无法识别命令或参数，请运行 dev --help 查看用法。");
  process.exitCode = 2;
}
