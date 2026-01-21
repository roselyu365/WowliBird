# Momtietie - Wowli Project

母女沟通助手项目 - 用 AI + 照片，让妈妈和女儿看到更多的彼此 ❤️

## 📂 项目结构

```
momtietie/
├── wowli/              # 主项目目录
│   ├── app/            # React Native iOS 应用
│   ├── server/         # Node.js 后端服务
│   ├── ios-widget/     # iOS 桌面小组件
│   └── README.md       # 详细文档 ← 点击查看
│
├── .git/               # Git 版本控制
└── README.md           # 本文件（项目概述）
```

## 🚀 快速开始

详细的安装和运行指南请查看：**[wowli/README.md](wowli/README.md)**

### 简要步骤：

1. **启动后端服务器**
   ```bash
   cd wowli/server
   npm install
   npm start
   ```

2. **运行移动应用**
   ```bash
   cd wowli/app
   npm install
   cd ios && pod install && cd ..
   npx expo start
   ```

3. **在 Xcode 中运行**
   ```bash
   open wowli/app/ios/Wowli.xcworkspace
   ```

## 🏗️ 技术栈

- **前端**: React Native + Expo + TypeScript
- **后端**: Node.js + Express + Socket.IO
- **数据库**: SQLite (本地)
- **AI**: Claude API (Pipeline + Agent 混合架构)
- **iOS Widget**: SwiftUI + WidgetKit

## 📖 文档

- **完整文档**: [wowli/README.md](wowli/README.md)
- **Widget 指南**: [wowli/WIDGET_GUIDE.md](wowli/WIDGET_GUIDE.md)

## 🎯 核心功能

- 📸 照片 + 文字分享
- 🤖 AI 情感翻译（Wowli 小鸟）
- 🐾 虚拟宠物互动系统
- 💬 每周一问（3 阶段深度对话）
- 📱 iOS 桌面小组件
- ⚡️ 实时 Socket.IO 通信

## 📝 License

MIT

---

Made with ❤️ for 妈妈和女儿
