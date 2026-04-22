# Paiagent 项目总结文档

## 1. 项目概述

Paiagent 是一个面向 AI Agent 工作流的可视化编排与调试平台，采用前后端分离架构，内置工作流执行引擎。用户可以通过拖拽节点、连线编排的方式构建 AI 工作流，并通过调试面板进行端到端测试，最终实现"文字输入 → 大模型处理 → 超拟人音频合成 → AI 播客播放"的完整链路。

## 2. 技术栈

| 层级 | 技术选型 | 版本 |
|------|---------|------|
| 前端框架 | React + TypeScript | React 18.2 |
| 画布引擎 | ReactFlow | 11.11 |
| UI 组件库 | Ant Design | 5.20 |
| 状态管理 | Zustand | 4.5 |
| HTTP 客户端 | Axios | 1.7 |
| 构建工具 | Vite | 4.5 |
| 后端框架 | Spring Boot | 2.7.18 |
| Java 版本 | JDK | 1.8 |
| 构建工具 | Maven | 3.9+ |
| 前后端通信 | REST API + JSON | - |

## 3. 系统架构

```
┌─────────────────────────────────────────────────────┐
│                     前端 (React)                      │
│  ┌──────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │ 节点面板  │  │  流图画布     │  │  调试抽屉     │  │
│  │NodePalette│  │ FlowCanvas   │  │ DebugDrawer   │  │
│  └──────────┘  └──────────────┘  └───────────────┘  │
│  ┌──────────────────────────────────────────────────┐ │
│  │              Zustand 状态管理                     │ │
│  └──────────────────────────────────────────────────┘ │
└────────────────────────┬────────────────────────────┘
                         │ REST API (JSON)
┌────────────────────────▼────────────────────────────┐
│                  后端 (Spring Boot)                   │
│  ┌──────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │Controller│  │   Service    │  │WorkflowEngine │  │
│  └──────────┘  └──────────────┘  └───────────────┘  │
│  ┌──────────────────────────────────────────────────┐ │
│  │         NodeExecutor 节点执行器体系               │ │
│  │  UserInput │ LLM │ Audio │ End                   │ │
│  └──────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

## 4. 项目目录结构

```
Paiagent/
├── frontend/                          # 前端项目
│   ├── index.html                     # HTML 入口
│   ├── package.json                   # 依赖配置
│   ├── tsconfig.json                  # TypeScript 配置
│   ├── vite.config.ts                 # Vite 构建配置（含 API 代理）
│   └── src/
│       ├── main.tsx                   # 应用入口
│       ├── App.tsx                    # 主应用布局
│       ├── App.css                    # 全局样式
│       ├── types/index.ts             # 类型定义
│       ├── store/workflowStore.ts     # Zustand 状态管理
│       ├── components/
│       │   ├── NodePalette.tsx         # 左侧节点菜单
│       │   ├── FlowCanvas.tsx          # ReactFlow 画布
│       │   └── DebugDrawer.tsx         # 调试抽屉
│       └── nodes/
│           ├── UserInputNode.tsx       # 用户输入节点
│           ├── LLMNode.tsx            # 大模型节点
│           ├── AudioNode.tsx          # 超拟人音频合成节点
│           └── EndNode.tsx            # 结束节点
│
└── backend/                           # 后端项目
    ├── pom.xml                        # Maven 配置
    └── src/main/
        ├── resources/
        │   └── application.properties # 应用配置
        └── java/com/paiagent/
            ├── PaiagentApplication.java  # 启动类
            ├── config/WebConfig.java      # CORS 跨域配置
            ├── controller/
            │   └── WorkflowController.java # 工作流 API 控制器
            ├── model/
            │   ├── WorkflowGraph.java     # 工作流图模型
            │   ├── FlowNode.java          # 流程节点模型
            │   ├── FlowEdge.java          # 流程边模型
            │   ├── ExecutionRequest.java  # 执行请求模型
            │   └── ExecutionResult.java   # 执行结果模型
            ├── service/
            │   └── WorkflowService.java   # 工作流业务服务
            └── engine/
                ├── ExecutionContext.java    # 执行上下文
                ├── NodeExecutor.java        # 节点执行器接口
                ├── WorkflowEngine.java      # 工作流引擎核心
                └── nodes/
                    ├── UserInputNodeExecutor.java  # 用户输入执行器
                    ├── LLMNodeExecutor.java         # 大模型执行器
                    ├── AudioNodeExecutor.java       # 音频合成执行器
                    └── EndNodeExecutor.java         # 结束节点执行器
```

## 5. 核心模块说明

### 5.1 前端模块

#### 节点面板 (NodePalette)
- 分类展示三类节点：基础节点（用户输入、结束）、AI 节点（大模型）、工具节点（超拟人音频合成）
- 支持拖拽操作，将节点拖入画布

#### 流图画布 (FlowCanvas)
- 基于 ReactFlow 构建，支持节点拖拽放置、位置调整
- 支持节点间连线，定义数据流向
- 提供缩放、平移、小地图等辅助功能
- 工具栏提供"调试"和"清空"按钮

#### 自定义节点
| 节点类型 | 配置项 | 颜色标识 |
|---------|--------|---------|
| 用户输入 | 输入文本 | 蓝色 |
| 大模型 | 模型选择、提示词 | 绿色 |
| 超拟人音频合成 | 音色选择、语速调节 | 橙色 |
| 结束 | 无 | 紫色 |

#### 调试抽屉 (DebugDrawer)
- 右侧抽屉面板，输入测试文本
- 调用后端 `/api/workflow/debug` 接口执行工作流
- 展示执行结果（成功/失败、输出变量、音频数据）
- 音频播放区域（当前为演示模式）

#### 状态管理 (Zustand)
- 统一管理节点列表、边列表、调试状态、执行结果
- 提供 `getWorkflow()` 方法获取完整工作流图数据

### 5.2 后端模块

#### 工作流引擎 (WorkflowEngine)
- 接收 `WorkflowGraph` 和用户输入
- 基于邻接表构建节点间依赖关系
- 从 `userInput` 类型节点开始，按拓扑顺序执行
- 通过 `ExecutionContext` 在节点间传递数据

#### 节点执行器体系
所有节点执行器实现 `NodeExecutor` 接口：

| 执行器 | 类型标识 | 功能 |
|--------|---------|------|
| UserInputNodeExecutor | `userInput` | 从上下文获取用户输入，作为流程起点 |
| LLMNodeExecutor | `llm` | 调用大模型 API（当前为模拟模式，支持 `{{input}}` 占位符替换） |
| AudioNodeExecutor | `audio` | 调用 TTS 服务合成音频（当前为模拟模式，返回 Base64 编码数据） |
| EndNodeExecutor | `end` | 收集执行上下文，标记工作流完成 |

#### API 接口
| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/workflow/execute` | 执行工作流 |
| POST | `/api/workflow/debug` | 调试工作流 |
| GET  | `/api/workflow/health` | 健康检查 |

## 6. 数据流

```
用户输入文字 → 前端组装 WorkflowGraph → POST /api/workflow/debug
    → WorkflowEngine 拓扑执行
        → UserInputNodeExecutor (获取输入)
        → LLMNodeExecutor (生成播客文本)
        → AudioNodeExecutor (合成音频)
        → EndNodeExecutor (汇总结果)
    → 返回 ExecutionResult (含音频数据)
→ 前端展示结果 & 播放音频
```

## 7. 环境兼容性适配

项目在 Node.js 14 + JDK 8 环境下进行了兼容性适配：

| 依赖 | 原始版本 | 降级版本 | 原因 |
|------|---------|---------|------|
| Vite | 5.4 | 4.5 | Node.js 14 不支持 ES2021+ 语法 |
| ReactFlow | @xyflow/react 12 | reactflow 11.11 | 包名与 API 变更 |
| Spring Boot | 3.2.5 | 2.7.18 | JDK 8 不支持 Spring Boot 3.x |
| Java | 21 | 1.8 | 环境限制 |

> **注意**：若使用 JDK 21 环境，可将 Spring Boot 升级回 3.x 版本以获得更好的性能和特性支持。

## 8. 后续扩展方向

1. **集成真实大模型 API**：在 `LLMNodeExecutor` 中替换模拟方法为 OpenAI / 通义千问 / 文心一言 API 调用
2. **集成真实 TTS 服务**：在 `AudioNodeExecutor` 中接入 Azure Speech / 阿里云 TTS / 火山引擎等超拟人语音合成服务
3. **工作流持久化**：引入数据库（MySQL/PostgreSQL），支持工作流的保存与加载
4. **WebSocket 实时反馈**：工作流执行过程中实时推送节点状态到前端
5. **更多节点类型**：条件分支、循环节点、HTTP 请求节点、代码执行节点等
6. **流式输出**：大模型节点支持流式响应，前端实时展示生成过程
7. **多工作流管理**：支持创建、切换、删除多个工作流
8. **节点配置面板**：点击节点弹出详细配置弹窗，支持更丰富的参数设置
