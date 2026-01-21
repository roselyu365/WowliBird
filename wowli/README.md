# Wowli - AI情绪翻译鸟

专为母女设计，用AI+照片，让妈妈和女儿看到更多的彼此。

## 📦 项目结构

```
wowli/
├── server/                 # 本地后端服务器
│   ├── ai/                # AI 处理（Pipeline + Agent 混合架构）
│   │   ├── pipeline.js    # 快速处理模式（90%场景）
│   │   ├── agent.js       # 复杂推理模式（10%场景）
│   │   ├── router.js      # 智能路由选择器
│   │   ├── prompts.js     # Wowli 人设和提示词
│   │   └── index.js       # AI 统一入口
│   ├── routes/            # API 路由
│   │   ├── messages.js    # 消息相关
│   │   ├── users.js       # 用户/家庭管理
│   │   ├── wowli.js       # 宠物状态
│   │   ├── weekly.js      # 每周一问
│   │   └── widget.js      # Widget 数据
│   ├── db/                # SQLite 数据库
│   │   └── database.js    # Schema 定义
│   ├── data/              # 静态数据
│   │   └── weeklyQuestions.js  # 问题库
│   ├── config.js          # 配置文件
│   └── index.js           # 服务器入口
│
├── app/                    # React Native iOS 应用
│   ├── app/               # Expo Router 页面（文件路由）
│   │   ├── _layout.tsx    # 根布局
│   │   ├── index.tsx      # 引导页
│   │   ├── home.tsx       # 首页
│   │   ├── camera.tsx     # 拍照
│   │   ├── reply.tsx      # 回复
│   │   ├── wowli-space.tsx # 宠物空间
│   │   └── settings.tsx   # 设置
│   ├── src/
│   │   ├── screens/       # Screen 组件
│   │   ├── components/    # 通用组件
│   │   ├── services/      # API 和 Widget 桥接
│   │   ├── context/       # 全局状态管理
│   │   ├── theme/         # 主题配色
│   │   └── types.ts       # TypeScript 类型定义
│   ├── ios/               # iOS 原生代码
│   │   ├── Wowli.xcworkspace  # Xcode 工作区
│   │   └── Podfile        # CocoaPods 依赖
│   ├── app.json           # Expo 配置
│   └── package.json
│
├── ios-widget/            # iOS 桌面小组件
│   └── WowliWidget.swift
│
├── WIDGET_GUIDE.md        # iOS 小组件搭建指南
└── README.md
```

## 🏗️ 技术架构

### 运行模式：Expo Development Build

```
┌─────────────────────────────────────────────────────┐
│                   开发工作流程                         │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Metro Bundler (Expo)          Xcode                │
│        ↓                          ↓                  │
│  JavaScript Bundle          Native iOS Code         │
│        ↓                          ↓                  │
│         ↘                      ↙                     │
│           iOS 设备/模拟器                             │
│                                                      │
└─────────────────────────────────────────────────────┘
```

**特点：**
- ✅ JavaScript 热重载（改代码立即生效）
- ✅ 使用 Expo 开发工具和生态
- ✅ 完整的原生功能（相机、权限等）
- ✅ 可以自定义原生模块
- ✅ 可发布到 App Store

### 数据流架构

```
┌──────────────┐
│  移动端 App   │  Socket.IO + REST API
│ (React Native)│ ←────────────────────┐
└──────────────┘                       │
                                       ↓
                              ┌─────────────────┐
                              │   后端服务器     │
                              │ (Node.js/Express)│
                              └─────────────────┘
                                       ↓
                    ┌──────────────────┼──────────────────┐
                    ↓                  ↓                  ↓
            ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
            │ AI Router    │  │   Socket.IO  │  │    SQLite    │
            │ (路径选择)    │  │   (实时通信) │  │   (数据存储) │
            └──────────────┘  └──────────────┘  └──────────────┘
                    ↓
        ┌───────────┴───────────┐
        ↓                       ↓
┌──────────────┐        ┌──────────────┐
│  Pipeline    │        │    Agent     │
│  (90%场景)   │        │  (10%场景)   │
│  单次调用     │        │  多轮推理     │
└──────────────┘        └──────────────┘
        ↓                       ↓
        └───────────┬───────────┘
                    ↓
            ┌──────────────┐
            │  Claude API  │
            └──────────────┘
```

### 核心功能模块

| 功能 | 实现方式 | 关键文件 |
|------|---------|---------|
| **照片分享** | React Native + Image Picker | `CameraScreen.tsx` |
| **实时通信** | Socket.IO | `api.ts`, `index.js` |
| **AI 情感翻译** | Claude API (Pipeline/Agent) | `ai/router.js`, `ai/pipeline.js`, `ai/agent.js` |
| **虚拟宠物** | 状态机 + SQLite | `wowli.js`, `WowliSpaceScreen.tsx` |
| **每周一问** | 3阶段问题库 | `weeklyQuestions.js`, `weekly.js` |
| **iOS Widget** | WidgetKit + App Groups | `WowliWidget.swift` |

## 🚀 快速开始

### 前置要求

- Node.js 20.x (已安装 ✅)
- Xcode 15+ (macOS)
- iOS 模拟器或真机
- CocoaPods (已安装 ✅)

### 1. 启动本地服务器

```bash
cd wowli/server

# 安装依赖
npm install

# 启动服务器（Mock 模式，不需要 Claude API）
npm start
# 或开发模式（支持热重载）
npm run dev
```

服务器启动后会显示：
- 本机访问: `http://localhost:3000`
- 手机访问: `http://192.168.x.x:3000` (你的 Mac 局域网 IP)

### 2. 配置 App 连接地址

编辑 `app/src/services/api.ts`，将 IP 地址改为你 Mac 的局域网 IP：

```typescript
const API_BASE = __DEV__
  ? 'http://100.115.212.91:3000'  // ← 改成你的 Mac IP
  : 'https://api.wowli.app';
```

**获取 Mac IP 地址：**
```bash
# macOS
ipconfig getifaddr en0  # WiFi
# 或者
ifconfig | grep "inet " | grep -v 127.0.0.1
```

### 3. 安装移动端依赖

```bash
cd wowli/app

# 安装 npm 依赖
npm install

# 安装 iOS 原生依赖
cd ios
pod install
cd ..
```

### 4. 启动开发环境

#### 方式 A：使用 Expo CLI（推荐）

```bash
# 终端 1：启动 Metro bundler
npx expo start --clear

# 终端 2：在 Xcode 中打开项目并运行
open ios/Wowli.xcworkspace
```

#### 方式 B：直接用 Xcode

```bash
# 打开 Xcode 工作区
open ios/Wowli.xcworkspace
```

在 Xcode 中：
1. 选择你的 iPhone 设备或模拟器
2. 选择 Scheme: **Wowli**
3. 点击 **Run ▶️** (或按 ⌘+R)

**注意：** Xcode 会自动启动 Metro bundler，如果遇到问题，可以在终端手动运行 `npx expo start`

### 5. 添加小组件（可选）

参考 [WIDGET_GUIDE.md](./WIDGET_GUIDE.md) 在 Xcode 中添加 Widget Extension。

## 👥 两台手机测试

1. 确保两台手机连接同一 WiFi
2. 启动服务器，记下 Mac 的局域网 IP
3. 在两台手机的 App 中配置相同的服务器地址
4. 手机 A 创建家庭，获得家庭 ID
5. 手机 B 输入家庭 ID 加入
6. 即可实时互发消息 🎉

## 🤖 AI 模式说明

项目采用 **Pipeline + Agent 混合架构**：

| 模式 | 使用场景 | 响应速度 | 成本 | 特点 |
|------|---------|---------|------|------|
| **Pipeline** | 90% 普通对话 | ~1-2s | 低 | 单次 API 调用，快速响应 |
| **Agent** | 10% 敏感话题 | ~3-5s | 中 | 多轮推理，更深入理解 |

### Agent 模式触发条件：

- 🔴 敏感话题：钱、健康、关系、外貌
- 💔 情绪冲突：抱怨、争吵、负面情绪
- 🔄 连续对话深度 > 5 轮
- 👎 用户负面反馈（评分 ≤ 2）

### 启用真实 Claude API

默认使用 **Mock 模式**（不调用真实 API）。

要启用真实 Claude API：

1. 编辑 `server/config.js`：
```javascript
USE_MOCK: false  // 改为 false
```

2. 设置环境变量：
```bash
export CLAUDE_API_KEY='your-api-key-here'
```

3. 重启服务器

## 🎨 可自定义内容

| 内容 | 文件位置 | 说明 |
|------|---------|------|
| **Wowli 说话风格** | `server/ai/prompts.js` | 修改人设、语气、回复模板 |
| **主题颜色** | `app/src/theme/colors.ts` | 修改配色方案 |
| **Wowli 形象** | `app/src/components/WowliPet.tsx` | 修改宠物外观和动画 |
| **每周问题** | `server/data/weeklyQuestions.js` | 自定义问题库 |
| **小组件样式** | `ios-widget/WowliWidget.swift` | 修改桌面小组件 UI |
| **服务器配置** | `server/config.js` | 端口、数据库路径、Mock 模式 |

## 📡 API 端点

### 消息相关
```
POST   /api/messages                    # 发送消息
GET    /api/messages/:familyId          # 获取历史消息
POST   /api/messages/:id/feedback       # 提交反馈（1-5星）
```

### 用户/家庭
```
POST   /api/users                       # 创建用户
GET    /api/users/:userId               # 获取用户信息
GET    /api/users/families/:familyId/members  # 获取家庭成员
POST   /api/users/families/:familyId/join     # 加入家庭
```

### Wowli 宠物
```
GET    /api/wowli/:familyId             # 获取宠物状态
POST   /api/wowli/:familyId/feed        # 喂食（增加快乐度）
POST   /api/wowli/:familyId/interact    # 互动（更新时间）
```

### 每周一问
```
GET    /api/weekly/:familyId/current    # 获取本周问题
POST   /api/weekly/:familyId/answer     # 提交回答
```

### Widget 数据
```
GET    /api/widget/:familyId/latest     # 获取最新数据（for Widget）
GET    /api/widget/:familyId/summary    # 获取摘要
```

### 健康检查
```
GET    /api/health                      # 服务器状态
```

## 🛠️ 技术栈

### 前端
- **框架**: React Native 0.76.5
- **导航**: Expo Router 4.0 (文件路由)
- **语言**: TypeScript 5.3.3
- **状态管理**: React Context API
- **UI**: React Native 原生组件 + 自定义样式
- **实时通信**: Socket.IO Client 4.7.4

### 后端
- **运行环境**: Node.js 20.x
- **框架**: Express 4.18.2
- **实时通信**: Socket.IO 4.7.4
- **数据库**: Better-SQLite3 9.4.3 (本地 SQLite)
- **AI**: Anthropic Claude API (SDK 0.24.0)
- **文件上传**: Multer 1.4.5

### iOS 原生
- **小组件**: iOS WidgetKit + SwiftUI
- **数据共享**: App Groups (UserDefaults)
- **构建工具**: CocoaPods 1.16.2

### 开发工具
- **打包**: Expo 52.0.0 + Metro Bundler
- **类型检查**: TypeScript
- **代码格式**: Babel

## 📚 数据库 Schema

### users 表
```sql
id, name, role (daughter/mother), family_id, avatar_url, created_at
```

### families 表
```sql
id, name, created_at
```

### messages 表
```sql
id, family_id, sender_id, image_path, caption, ai_response, ai_mode (pipeline/agent), created_at
```

### feedback 表
```sql
id, message_id, user_id, rating (1-5), used_suggestion, created_at
```

### wowli_status 表
```sql
family_id, happiness (0-100), hunger (0-100), last_fed, last_interaction
```

## 🐛 常见问题

### 1. Metro bundler 未启动
```bash
# 手动启动
npx expo start --clear
```

### 2. CocoaPods 安装失败
```bash
cd ios
pod deintegrate
pod install
```

### 3. Xcode 编译错误
```bash
# 清理构建缓存
cd ios
rm -rf build
xcodebuild clean
```

### 4. Socket.IO 连接失败
- 检查服务器是否运行
- 确认 IP 地址配置正确
- 确保设备在同一 WiFi 网络

### 5. 图片上传失败
- 检查相机权限（Settings → Wowli → Camera）
- 查看服务器日志

## 📄 License

MIT

---

Made with ❤️ for 妈妈和女儿
