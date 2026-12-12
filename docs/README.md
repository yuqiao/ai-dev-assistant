# 为什么从个人开发助手开始

最初的问题是，在 AI 可以辅助写代码的情况下，熟悉 Java 和 Python 的开发者，适合用什么产品学习 TypeScript？

我们希望做出平时排错时愿意打开的工具，同时练到独立读代码、写核心逻辑、调试和评审 AI 生成代码的能力。选定的产品是 **AI Dev Assistant**，先做一个本地命令行工具，从日志分析逐步扩展到代码理解和工具调用。

## 讨论过的方向

下表是针对当前学习目标的取舍。不同教程有不同的起点，业界没有统一的首选项目排名。

| 候选产品        | 主要练习                              | 在本项目中的位置           |
| --------------- | ------------------------------------- | -------------------------- |
| AI 命令行助手   | Node.js、异步、API 集成               | 产品主线                   |
| AI 日志分析助手 | 外部数据验证、统计、LLM 摘要          | 第一个可独立交付的功能     |
| AI Chatbot      | 流式输出、会话状态、React             | 先做终端问答，后续可接 Web |
| AI 个人知识库   | 文件处理、检索增强生成（RAG）、数据库 | 出现跨文档检索需求后再评估 |
| MCP Server      | Schema、协议、Tool Calling            | 将成熟能力提供给其他客户端 |
| AI Agent        | 工具选择、上下文管理、任务编排        | 先验证单个工具，再组合调用 |
| AI SaaS         | 全栈、认证、数据库、部署              | 有多人使用需求时再决定     |

此前在 `learnts` 里规划的 JSONL 分析器可以作为第一个模块。它能在没有网络和模型的情况下验收。同一份日志的计数和坏行行号应当稳定，后续可以用这些事实核对模型给出的解释。

## 和 AI 一起学习

| 学习者负责                       | AI 可以协助                        |
| -------------------------------- | ---------------------------------- |
| 拆分需求、设计类型、决定边界行为 | 搭脚手架、解释陌生 API、比较方案   |
| 编写核心逻辑、解释类型错误       | 准备样例、提出反例、编写验收测试   |
| 定位故障、补回归测试、评估取舍   | 做 Code Review，指出遗漏的失败路径 |

每次选择一个可验证的小目标。先预测或独立实现，遇到问题先解释具体失败，再按需获取提示。验收时运行 `pnpm check`，核对目标用例确实执行，并用一个陌生输入复测。重点检查外部数据是否得到验证、异步失败是否能定位，以及 AI 生成的 `any` 和类型断言是否掩盖了问题。

## 讨论依据

- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html) 适合对照 Java 理解结构类型及运行时差异。
- [Vercel AI SDK 的 Node.js 教程](https://ai-sdk.dev/docs/getting-started/nodejs) 展示了怎样从终端流式对话开始构建 Agent。
- [AI SDK 结构化输出](https://ai-sdk.dev/docs/ai-sdk-core/generating-structured-data) 说明如何用 Schema 约束并验证模型输出。
- [Anthropic 关于 AI 辅助与编程技能形成的实验](https://www.anthropic.com/research/AI-assistance-coding-skills) 研究的是学习 Python Trio 的工程师。这里借鉴其对代码理解、排错和主动思考的关注，不能据此断定哪一种 TypeScript 项目最好。

继续阅读[六阶段路线图](roadmap.md)或直接查看[第一项实战](first-task.md)。
