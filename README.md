# CookGPT

一个基于 RAG（检索增强生成）技术的智能烹饪助手，提供食谱推荐、营养指导和健康饮食建议。

## 功能特性

- AI 驱动的烹饪问答系统
- 基于向量数据库的知识检索
- 现代化响应式 UI 设计
- 可点击的来源网站链接
- 支持多语言交互（默认中文）
- 实时流式响应

## 技术栈

### Frontend
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Roboto 字体

### AI/ML
- OpenAI GPT-4
- LangChain
- AI SDK
- 向量嵌入技术

### Database
- Supabase（向量存储）
- PostgreSQL

### Tools
- Puppeteer（网页抓取）
- React Markdown
- Material Icons

## 项目结构

```
├── app/
│   ├── api/chat/          # 聊天 API 路由
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 主页面
├── components/
│   ├── ChatInput.tsx      # 聊天输入组件
│   ├── ChatOutput.tsx     # 聊天输出组件
│   └── ui/                # UI 组件库
├── lib/
│   └── utils.ts           # 工具函数
├── seed.ts                # 数据种子文件
└── package.json
```

## 环境配置

创建 `.env.local` 文件并配置以下环境变量：

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_API_BASE_URL=your_openai_base_url
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

## 安装和运行

### 使用 pnpm（推荐）

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start
```

### 使用 npm

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

## 数据初始化

运行种子文件来初始化向量数据库：

```bash
pnpm seed
```

## 部署

### Vercel 部署

1. 将项目推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量
4. 部署

### 其他平台

项目支持部署到任何支持 Next.js 的平台，如：
- Netlify
- Railway
- DigitalOcean App Platform

## 开发说明

### 主要功能

1. **聊天界面**：基于 `@ai-sdk/react` 的流式聊天
2. **RAG 系统**：使用 Supabase 向量数据库进行知识检索
3. **响应式设计**：适配移动端和桌面端
4. **来源链接**：每个回答都包含可点击的来源网站

### 自定义配置

- 修改 `app/api/chat/route.ts` 中的 prompt 模板
- 调整 `components/ChatOutput.tsx` 中的消息样式
- 更新 `seed.ts` 中的数据源

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request 来改进项目。
