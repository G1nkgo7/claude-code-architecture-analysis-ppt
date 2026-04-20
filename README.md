# Claude Code 源码架构解析

## 项目简介
本项目是一个基于 React、TypeScript 和 Vite 的演示应用，旨在解析 Claude Code 的源码架构。通过结合讲解稿内容和多媒体资源，展示 Claude Code 的事件回顾、架构设计、安全机制等内容，帮助开发者更好地理解现代 AI 工程系统的设计理念。

## 项目背景
2026 年 3 月 31 日，Claude Code 的源码因配置失误被意外泄露。这一事件不仅引发了广泛的讨论，也为开发者提供了一个深入学习和分析现代 AI 工程系统的机会。本项目基于泄露的源码和相关资料，提炼出 Claude Code 的核心架构和设计理念。

## 项目结构
```
public/
  images/  # 存放演示所需的图片
src/
  components/
    slides/  # 每页 PPT 的组件
    ui/      # 通用 UI 组件
  lib/       # 工具函数
  assets/    # 其他资源
```

## 使用方法
1. 克隆仓库：
   ```bash
   git clone <repository-url>
   ```
2. 安装依赖：
   ```bash
   npm install
   ```
3. 启动开发服务器：
   ```bash
   npm run dev
   ```
4. 打开浏览器访问 `http://localhost:3000`。

## 内容概览
### 事件回顾
- 描述 Claude Code 源码泄露事件的经过。
- 事件的时间线和关键人物。
- 泄露的原因及其影响。

### 架构设计
- 多层次 Prompt 系统：
  - 静态提示词：所有用户共享的规则和约束。
  - 动态提示词：根据用户个性化需求动态生成。
- SYSTEM_PROMPT_DYNAMIC_BOUNDARY 的设计：
  - 静态部分与动态部分的分界。
  - 提高缓存效率，支持个性化。

### 安全机制
- 权限管理：
  - Ask Mode、Auto Mode 和 Bypass Mode 的权限模式。
  - 信任模型：用户白名单、域名允许列表、行为分析等。
- 沙箱系统：
  - 隔离环境、资源限制、网络策略等多层次安全防护。

## 亮点
- **Harness Engineering**：
  - 将复杂的 AI 模型转化为稳定可靠的工程系统。
  - 包括工具集成、安全机制、反馈循环、记忆系统等。
- **Skill 系统**：
  - 替代 MCP 的轻量化技能加载方式。
  - 减少上下文消耗，提高系统效率。

## 贡献
欢迎提交 Issue 或 Pull Request 来改进本项目。

## 许可证
MIT License
