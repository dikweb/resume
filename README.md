# 丁凯 · 简历

个人简历页面（Next.js 15 + Tailwind CSS v4），静态导出部署到 GitHub Pages（basePath `/resume`）。

## 本地运行

```bash
npm install
npm run dev
```

打开 http://localhost:3000 查看。

## 生成 PDF

```bash
npm run pdf
```

## 目录结构

```
src/
  app/page.tsx                     # 根页面：展示简历
  app/layout.tsx                   # 根布局（引入 globals.css）
  app/globals.css                  # Tailwind v4 + 简历版式与打印样式
  components/resume/full-resume.tsx # 简历版式组件
  components/resume/resumeData.full.ts # 简历内容数据
public/avatars/avater.jpg          # 头像
scripts/pdf.mjs                    # 本地导出 A4 PDF
```
