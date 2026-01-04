## 启动说明

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```


## 项目架构与目录设计

项目使用 React + TypeScript + Vite 构建。

### 目录结构

```
src/
├── assets/          # 静态资源
├── components/      # 公共组件
│   └── ChatDetail/  # 聊天详情相关组件 (ChatInput, MessageList)
├── context/         # 全局 Context (ContactContext)
├── layouts/         # 布局组件
├── pages/           # 页面组件 (Home)
├── services/        # API 服务与 Mock 配置
└── utils/           # 工具函数 (axios 封装)
```

## 请求封装思路

项目采用了 `axios` 进行 HTTP 请求封装，并结合 `axios-mock-adapter` 进行数据模拟。

1.  **统一封装 (`src/utils/request.ts`)**：
    *   创建 Axios 实例，配置基础 URL 和超时时间。
    *   **请求拦截器**：预留了 Token 注入位置。
    *   **响应拦截器**：统一处理 HTTP 状态码和后端业务码，集成了 Ant Design 的 `message` 组件进行全局错误提示。

2.  **Mock 数据 (`src/services/mockAdapter.ts`)**：
    *   拦截特定的 API 请求（如 `/mock/chat/:id`）。
    *   模拟网络延迟（Random Delay）和随机成功/失败，以测试前端的健壮性。
    *   动态生成大量聊天记录用于测试长列表性能。

## 性能优化措施

1.  **虚拟列表 (`MessageList.tsx`)**：
    *   引入 `react-virtuoso` 库处理长列表渲染。
    *   **优势**：无论聊天记录有多少条（本项目模拟了 200+ 条），DOM 中仅渲染可视区域内的元素，极大降低了内存占用和重绘开销。
    *   **特性**：支持自动滚动到底部（`alignToBottom`）、跟随新消息滚动（`followOutput`）。

2.  **按需渲染**：
    *   消息气泡根据 `type` (text/image/location) 进行条件渲染。
    *   时间分割线 (`time-divider`) 仅在特定条件下显示。

## 功能实现与耗时统计

| 功能模块 | 描述 | 耗时 (预估) |
| **虚拟列表重构** | 使用 `react-virtuoso` 替换原生渲染，支持高性能长列表 | ~15 分钟 |
| **消息发送逻辑** | 实现发送状态管理 (Sending/Success/Fail)、模拟接口延迟、失败重试机制 | ~20 分钟 |
| **草稿保存** | 基于 `localStorage` + `Context` 实现跨会话草稿自动保存与恢复 | ~15 分钟 |
| **未读/草稿提示** | 在左侧会话列表实时显示红色 `[草稿]` 标记 | ~15 分钟 |

## 其他说明

*   **UI 组件库**：使用了 Ant Design (`antd`) 的图标和部分组件。
*   **状态管理**：使用 React Context (`ContactContext`) 管理联系人列表、当前选中会话以及草稿状态。
*   **样式方案**：原生 CSS Module 风格（`.css` 文件），使用了 Flexbox 进行布局,仿照微信实现。
