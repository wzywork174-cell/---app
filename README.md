# 张雪峰 · 志愿填报助手

打开网页就能和张雪峰聊志愿填报。使用 DeepSeek API 驱动，部署在 Vercel（免费）。

## 快速部署（5分钟）

### 1. 获取 DeepSeek API Key

去 [platform.deepseek.com/api_keys](https://platform.deepseek.com/api_keys) 注册，创建一个 API Key。新用户送免费额度，够聊几百次。

### 2. 部署到 Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/zhangxuefeng-chat&env=DEEPSEEK_API_KEY)

或者手动：

```bash
npm install
cp .env.local.example .env.local
# 编辑 .env.local，填入你的 DEEPSEEK_API_KEY
npm run dev    # 本地运行
```

部署到 Vercel 时，在 Environment Variables 中设置 `DEEPSEEK_API_KEY`。

### 3. 分享链接

部署后 Vercel 会给你一个 `xxx.vercel.app` 链接，发给侄子直接打开就能聊。

## 本地运行

```bash
npm install
cp .env.local.example .env.local
# 编辑 .env.local 填入 API Key
npm run dev
# 打开 http://localhost:3000
```

## 费用

DeepSeek API 极便宜，一次对话约 ¥0.002-0.01，10块钱够聊上千次。
