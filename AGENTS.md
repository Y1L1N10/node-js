# Repository Guidelines

## 项目结构与模块组织
- 源码：`src/`（入口：`src/index.js`）。
- 示例：`src/examples/`（`arrays.js`、`objects.js`、`functions.js`、`classes.js`）。
- 文件演示：`src/file-operations.mjs`（使用 Node API 读写 JSON）。
- 其他：示例数据 `data.json`；文档 `README.md`、`CLAUDE.md`。
- 模块系统：ESM（`"type": "module"`），统一使用 `import`/`export`。

## 构建、测试与本地开发
- `npm install`：安装依赖（开发依赖含 `nodemon`）。
- `npm start`：通过 `src/index.js` 运行全部示例。
- `npm run dev`：开发模式（自动重载）。
- 单个示例：`npm run arrays | objects | functions | classes | file-demo` 运行对应模块。

## 代码风格与命名
- 缩进 2 空格；使用分号与单引号。
- 文件名使用 lowerCamelCase；需要时使用 `.mjs`。
- 仅使用 ESM 导入：相对路径 `import`；避免 CommonJS `require`。
- 注释简洁，中文友好；示例应可独立运行。

## 测试指南
- 当前：未配置测试（`npm test` 为占位）。
- 建议：引入 Jest 或 Vitest；用 `tests/` 或 `src/__tests__/`，命名 `*.test.js`。
- 覆盖率：新增代码建议 ≥80%，按示例模块编写单元测试。
- 运行（完成配置后）：`npm test` 或 `npx vitest run`。

## 提交与合并请求
- 提交信息建议使用 Conventional Commits（如：`feat: add array dedupe example`、`chore: update nodemon config`）。
- 语气用祈使句，范围小而清晰；必要时标注受影响文件（如 `src/examples/arrays.js`）。
- PR 需包含：变更摘要、动机说明、（如涉及控制台输出）前后对比、关联 issue。
- 变更聚焦；新增可运行脚本请同步更新 `README.md`。

## 安全与配置提示
- Node 版本：建议 18+（ESM 与 `fs/promises` 特性）。
- 文件 I/O：校验路径并使用 `try/catch`，输出明确错误信息。
- 数据文件：示例数据置于 `data.json`；勿提交密钥或环境变量。

## 新增示例流程
- 将代码放到 `src/examples/`，不污染全局作用域。
- 在 `package.json` 增加脚本，例如：`"dates": "node src/examples/dates.js"`。
- 运行应独立且输出清晰的段落标题，便于阅读与验证。
