# Resume Builder - 在线简历生成器

一个跨平台的桌面简历生成工具，基于 Electron + React + Puppeteer 构建。

## 功能特性

- 📝 **表单编辑**：支持填写个人信息、教育经历、工作经历、技能、项目经历等
- 👁️ **实时预览**：右侧实时预览简历效果，所见即所得
- 🎨 **主题切换**：
  - 6种主题色调（经典蓝、清新绿、优雅紫、活力橙、热情红、商务黑）
  - 3种排版布局（经典纵向、两栏布局、三栏布局）
  - 3种字体风格（现代无衬线、经典衬线、极简风格）
- 📄 **PDF 导出**：使用 Puppeteer 高质量导出 PDF
- 💾 **数据持久化**：自动保存到本地存储
- 🖥️ **跨平台**：支持 Windows、macOS、Linux

## 技术栈

- **前端**：React 18 + Vite + TailwindCSS
- **桌面**：Electron 28
- **PDF 生成**：Puppeteer + Express
- **状态管理**：React Context + localStorage

## 项目结构

```
wb54/
├── electron/              # Electron 主进程
│   ├── main.js           # 主进程入口
│   └── preload.js        # 预加载脚本
├── server/               # PDF 导出服务
│   ├── pdfServer.js      # Express 服务器
│   ├── pdfGenerator.js   # Puppeteer PDF 生成器
│   └── pdf-renderer/     # PDF 渲染模板
│       └── index.html
├── src/                  # React 前端
│   ├── components/       # 组件
│   │   ├── forms/        # 表单组件
│   │   ├── resume-templates/  # 简历布局模板
│   │   ├── FormSidebar.jsx
│   │   ├── ResumePreview.jsx
│   │   └── ThemeSelector.jsx
│   ├── context/          # 状态管理
│   │   └── ResumeContext.jsx
│   ├── data/             # 数据和配置
│   │   ├── defaultResume.js
│   │   └── themes.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

同时启动 Vite 开发服务器和 Electron：

```bash
npm run electron:dev
```

### 仅启动前端开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 仅启动 PDF 导出服务

```bash
node server/pdfServer.js
```

服务运行在 http://localhost:3001

### 构建生产版本

```bash
npm run build
```

### 打包桌面应用

```bash
npm run electron:build
```

打包后的文件在 `release/` 目录。

## 使用说明

1. **填写信息**：在左侧表单中依次填写个人信息、工作经历、教育经历等
2. **选择主题**：切换到「主题设置」标签，选择喜欢的色调、布局和字体
3. **实时预览**：右侧会实时显示简历效果
4. **导出 PDF**：点击「导出 PDF」按钮，选择保存位置即可

## API 接口

### POST /api/export-pdf

导出简历为 PDF。

**请求体：**
```json
{
  "resumeData": { ... },
  "colorTheme": "blue",
  "layout": "two-column",
  "fontFamily": "modern"
}
```

**响应：** PDF 文件流

### GET /api/health

健康检查。

## 核心难点解析

### 主题切换

使用 CSS 变量 + React Context 实现：
1. 定义主题配置（颜色、布局、字体）
2. 在 Context 中管理当前主题状态
3. 切换主题时动态修改 `document.documentElement` 的 CSS 变量
4. 所有组件使用 TailwindCSS 的自定义颜色类，自动响应主题变化

### 简历导出（Puppeteer）

1. Express 服务接收导出请求
2. Puppeteer 启动无头浏览器，加载专门的 PDF 渲染页面
3. 通过 `page.evaluate()` 注入简历数据并调用渲染函数
4. 使用 `page.pdf()` 生成 A4 尺寸的 PDF
5. 返回 PDF Buffer 给前端下载

### 多布局模板

每种布局都是独立的 React 组件：
- `SingleColumnLayout` - 经典纵向单栏
- `TwoColumnLayout` - 左右两栏（信息 + 经历）
- `ThreeColumnLayout` - 三栏高密度布局

通过动态组件渲染实现布局切换。

## 许可证

MIT
