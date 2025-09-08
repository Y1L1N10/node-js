# Node.js 学习项目

一个模块化的 JavaScript 和 Node.js 学习项目，包含基础语法示例和文件操作演示。

## 项目特性

- ✅ **模块化设计** - 按功能分离的代码结构
- ✅ **ES 模块** - 现代 JavaScript 模块系统
- ✅ **实用示例** - 每个概念都有可执行的代码示例
- ✅ **中文注释** - 便于理解的中文注释
- ✅ **开发工具** - 集成 nodemon 用于开发环境

## 快速开始

### 安装依赖

```bash
npm install
```

### 运行项目

```bash
# 运行所有示例
npm start

# 开发模式（自动重载）
npm run dev

# 运行特定模块
npm run arrays      # 数组操作
npm run objects     # 对象操作
npm run functions   # 函数示例
npm run classes     # 类示例
npm run file-demo   # 文件操作
```

## 项目结构

```
node-js-learning/
├── src/
│   ├── index.js              # 主入口文件
│   ├── file-operations.mjs   # 文件操作示例
│   └── examples/
│       ├── arrays.js        # 数组操作
│       ├── objects.js       # 对象操作
│       ├── functions.js     # 函数示例
│       └── classes.js       # 类示例
├── data.json                # 示例数据文件
├── package.json             # 项目配置
├── CLAUDE.md                # Claude Code 指导文档
└── README.md               # 项目说明
```

## 学习内容

### 1. 数组操作 (`src/examples/arrays.js`)
- 基本操作：合并、截取、排序、反转
- 搜索方法：indexOf、includes
- 迭代方法：forEach、map、filter、reduce
- 高级特性：解构、去重

### 2. 对象操作 (`src/examples/objects.js`)
- 对象解构和属性简写
- 展开运算符
- 动态属性设置
- 对象合并

### 3. 函数示例 (`src/examples/functions.js`)
- 函数声明方式：传统函数、函数表达式、箭头函数
- 高级特性：默认参数、剩余参数
- 函数式编程：柯里化、高阶函数
- 模板字符串

### 4. 类示例 (`src/examples/classes.js`)
- 传统构造函数 vs ES6 类
- 继承和方法重写
- 静态方法和属性

### 5. 文件操作 (`src/file-operations.mjs`)
- ES 模块导入
- 异步文件操作
- 错误处理
- JSON 文件处理

## 开发指南

### 添加新示例

1. 在对应的模块文件中添加新示例
2. 确保代码是自包含的，可以直接运行
3. 添加适当的中文注释
4. 在 package.json 中添加对应的运行脚本（如果需要）

### 代码规范

- 使用 ES6+ 语法
- 保持模块化设计
- 添加清晰的注释
- 确保每个示例都能独立运行

### 测试

```bash
# 测试单个模块
node src/examples/arrays.js

# 测试所有模块
npm start
```

## 技术栈

- **Node.js** - 运行环境
- **ES Modules** - 模块系统
- **nodemon** - 开发工具（开发依赖）

## 贡献

欢迎提交问题报告和改进建议！

## 许可证

MIT License