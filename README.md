# sport-activities-platform

作业要求(一)
可以使用 AI助手，但你要对其输出负责给你的 Web 应用起个独一无二的名字吧针对你的选题，调研现有类似应用的功能使用前后端分离的方式，前端采用 SPA 形式前端建议使用 Vite + React + TailwindCSs页面组件化，实现独立、可重用的小部件基于 Github 进行代码管理和持续集成

作业要求(二)
基于分层架构，进行后端的结构设计
使用符合 RESTful 风格的 API 设计
基于面向对象的思想进行代码设计
文件名、类名、方法名、属性名有意义使用 AI 工具为代码生成规范的注释
文件中的类的设计满足单一职责原则
使用关系型数据库实现数据持久化功能

Web 开发》大作业评分规则
对每个选题所提交的作业按照功能点的完成情况进行打分，并分别进行排序，确定大
作业的成绩，大作业基础分 100，最终成绩可超过 100 分，最低 0 分，最高 120 分。
一. 软件功能
编号 盲盒抽盒机 体育活动室
1 多用户注册、 登录
2 盲盒管理 活动管理
3 盲盒抽取 活动报名
4 盲盒订单管理 活动订单管理
5 盲盒列表查看 活动列表查看
6 盲盒详情查看 活动详情查看
7 玩家秀 活动评论
8 盲盒搜索 活动搜索
对应选题提交的最终软件产物应包含以上基础功能。若任一功能缺失，则每项功能从
总分中扣除 12.5 分;若有相关功能实现，但完成度不足，则根据实际情况进行该功能的 打
分，单功能扣除分数不超过 12.5 分。除以上基础功能外，可额外实现一些附加功能。附加
功能将会结合完成度给予加分。单功能按照完成情况加分 5-10 分，附加功能加分最多不超
过 20 分。
二. 开发活动
除最终的执行程序外，对于前后端技术的理解与应用，以及进行的相关开发、测试和集
成、部署活动也是大作业会进行考量的方面。单项未完成则从总成绩中最多扣除 10 分，最
多累计扣除 30 分。具体包括：
1. 前端的代码设计组件化、模块化水平;
2. 是否基于 GitHub Actions 进行了持续集成活动(代码集成、自动化测试过程等);
3. 文件的命名、方法的命名、代码实现是否体现出良好的编码习惯;
4. Web 服务接口设计是否具有 RESTful 风格，并且具有一致性;
5. 最终的软件是否可在生产环境运行。
注:如出现界面雷同，或者代码相似度大于 90%，人工检查后确认为代码抄袭的，则跳
过上述的分数计算规则，所有相关学生的大作业成绩均记为 0 分。


完整项目实施方案
1. 项目命名与选题建议
项目名称：TaskForge（任务锻造工坊）

选题建议：任务管理系统（类似简版Trello）

理由：功能明确，适合展示前后端技术

核心功能：

用户注册/登录

任务创建/编辑/删除

任务状态管理（待办/进行中/已完成）

任务分类与筛选

2. 技术栈选择
层级	技术	作用
前端	React 18 + Vite + TailwindCSS	SPA 界面开发
状态管理	Zustand/Jotai	轻量级状态管理
路由	React Router v6	页面导航
HTTP客户端	Axios	API 请求
后端	Node.js + Express	RESTful API 服务
数据库	SQLite（开发）/ PostgreSQL（生产）	数据持久化
ORM	Prisma	数据库操作
部署	Vercel（前端）+ Railway（后端）	免费云部署
3. 项目结构设计
text
task-forge/
├── frontend/              # 前端项目
│   ├── src/
│   │   ├── components/    # 可重用组件
│   │   ├── pages/         # 页面组件
│   │   ├── api/           # API 请求封装
│   │   ├── stores/        # 状态管理
│   │   ├── App.jsx        # 主应用
│   │   └── main.jsx       # 入口文件
│   ├── tailwind.config.js # Tailwind 配置
│   └── vite.config.js     # Vite 配置
│
├── backend/               # 后端项目
│   ├── src/
│   │   ├── controllers/   # 控制器层
│   │   ├── services/      # 服务层
│   │   ├── repositories/  # 数据访问层
│   │   ├── models/        # 数据模型
│   │   ├── routes/        # API 路由
│   │   ├── utils/         # 工具类
│   │   └── app.js         # 应用入口
│   ├── prisma/            # ORM 配置
│   └── package.json
│
├── .github/workflows/     # GitHub CI/CD 配置
└── README.md              # 项目文档

按你之前给我建议的这些，给我一个详细的计划表，从头开始做，我需要按什么样的顺序学什么做什么，我没有太多时间，写代码的工作可以由ai大模型代劳，我只是需要完成这样一份作业，我只需要清晰整体的框架以及每一部分的整体逻辑就好。我的选题是体育活动室，是一个功能类似于“闪动“小程序的网页，具体要求你可以看我给你的图片




我理解你的需求了！作为一个时间紧张的小白，你需要一个**高效完成大作业的实战计划**。我会提供一个清晰的「流水线式」执行方案，你只需要按顺序执行每一步，AI 会完成 80% 的编码工作，你只需关注整体框架和逻辑。

### 📅 极简高效计划表（7 天完成）
```mermaid
gantt
    title 体育活动室大作业执行计划
    dateFormat  YYYY-MM-DD
    section 第1天 环境搭建
    创建GitHub仓库           :a1, 2023-10-01, 1d
    安装基础环境             :a2, after a1, 1d

    section 第2天 数据库设计
    设计数据表结构           :b1, 2023-10-02, 1d
    生成初始化SQL            :b2, after b1, 1d

    section 第3天 后端框架
    创建分层目录             :c1, 2023-10-03, 1d
    生成核心类文件           :c2, after c1, 1d

    section 第4天 前端框架
    创建页面组件             :d1, 2023-10-04, 1d
    配置TailwindCSS         :d2, after d1, 1d

    section 第5天 功能实现
    生成CRUD代码            :e1, 2023-10-05, 1d
    实现核心交互             :e2, after e1, 1d

    section 第6天 联调测试
    本地运行验证             :f1, 2023-10-06, 1d
    录制功能视频             :f2, after f1, 1d

    section 第7天 提交准备
    编写README              :g1, 2023-10-07, 1d
    配置CI/CD              :g2, after g1, 1d
```

---

### 🧩 详细执行指南（AI 辅助版）
#### **第 1 天：环境搭建（1 小时）**
1. **创建 GitHub 仓库**
   - 访问 [github.com](https://github.com) 注册账号
   - 新建仓库 `sport-activity-platform`
   - 初始化时勾选 `Add a README file`

2. **本地开发环境**
   ```bash
   # 安装必备软件
   - Node.js 18.x (官网下载)
   - VSCode (代码编辑器)

   # 克隆仓库到本地
   git clone https://github.com/你的账号/sport-activity-platform.git
   cd sport-activity-platform
   ```

#### **第 2 天：数据库设计（1 小时）**
1. **设计表结构**（使用 AI 生成）
   给 AI 的提示词：
   > "设计一个体育活动平台的SQLite数据库，需要以下表：  
   > - 用户表（注册登录）  
   > - 活动表（运动项目）  
   > - 报名表（用户报名记录）  
   > - 评论表（活动评论）  
   > 输出SQL建表语句"

2. **创建数据库文件**
   ```bash
   # 在项目根目录创建
   touch backend/sport.db
   ```

#### **第 3 天：后端框架（2 小时）**
1. **创建分层目录**
   ```
   backend/
   ├── controllers/   # API接口
   ├── services/      # 业务逻辑
   ├── models/        # 数据模型
   ├── routes/        # 路由配置
   └── app.js         # 入口文件
   ```

2. **生成核心文件**（AI 辅助）
   给 AI 的提示词：
   > "用Express.js写一个用户注册的RESTful API，包含：  
   > 1. POST /api/register 接口  
   > 2. 使用SQLite数据库  
   > 3. 密码加密存储  
   > 4. 返回JWT token"

#### **第 4 天：前端框架（2 小时）**
1. **初始化 React 项目**
   ```bash
   # 创建前端项目
   npm create vite@latest frontend -- --template react
   cd frontend
   npm install
   ```

2. **配置 TailwindCSS**
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```
   修改 `tailwind.config.js`:
   ```js
   module.exports = {
     content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
   }
   ```

#### **第 5 天：功能实现（3 小时）**
1. **生成核心页面**（AI 辅助）
   给 AI 的提示词：
   > "用React写一个活动列表页：  
   > 1. 使用TailwindCSS样式  
   > 2. 从后端API获取数据（/api/activities）  
   > 3. 显示活动名称、时间、地点  
   > 4. 包含搜索功能"

2. **关键组件清单**
   ```markdown
   src/
   ├── pages/
   │   ├── Home.jsx        # 首页-活动列表
   │   ├── Activity.jsx    # 活动详情
   │   └── Profile.jsx     # 个人中心
   └── components/
       ├── ActivityCard.jsx  # 活动卡片
       ├── CommentForm.jsx   # 评论表单
       └── SearchBar.jsx     # 搜索框
   ```

#### **第 6 天：联调测试（2 小时）**
1. **启动项目**
   ```bash
   # 终端1：启动后端
   cd backend
   npm install
   node app.js  # 监听 3001 端口

   # 终端2：启动前端
   cd frontend
   npm run dev  # 访问 http://localhost:5173
   ```

2. **测试账号**
   ```markdown
   管理员： admin@test.com / admin123
   普通用户： user@test.com / user123
   ```

#### **第 7 天：提交准备（2 小时）**
1. **编写 README.md**
   ```markdown
   # 体育活动平台

   ## 本地运行指南
   1. 启动后端：`cd backend && npm install && node app.js`
   2. 启动前端：`cd frontend && npm install && npm run dev`

   ## 功能演示
   [点击观看演示视频](demo.mp4)

   ## 技术栈
   - 前端：Vite + React + TailwindCSS
   - 后端：Express.js + SQLite
   ```

2. **配置持续集成**
   创建 `.github/workflows/ci.yml`：
   ```yaml
   name: CI
   on: [push]
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
         - run: npm ci
         - run: npm test  # 简单测试
   ```

---

### 🧠 你需要理解的 5 个核心逻辑
1. **前后端通信**
   ```mermaid
   sequenceDiagram
       前端->>后端: GET /api/activities
       后端->>数据库: 查询活动数据
       数据库-->>后端: 返回数据
       后端-->>前端: JSON格式响应
   ```

2. **用户认证流程**
   ```mermaid
   graph LR
       用户输入账号密码 --> 后端验证 --> 生成JWT令牌 --> 前端存储
       前端请求 --> 携带令牌 --> 后端验证 --> 返回数据
   ```

3. **数据流动**
   ```
   数据库 ←→ 模型层 ←→ 服务层 ←→ 控制器层 ←→ 前端
   ```

4. **组件关系**
   ```mermaid
   graph TD
       App-->首页
       App-->活动详情
       App-->个人中心
       首页-->活动卡片
       活动详情-->评论表单
   ```

5. **部署逻辑**
   ```
   代码提交 → GitHub → CI测试 → 生成可运行包 → 本地执行
   ```

---

### 📦 最终提交清单
1. GitHub 仓库链接
2. 演示视频 `demo.mp4`（3分钟展示核心功能）
3. 数据库文件 `backend/sport.db`
4. 项目文档 `README.md`
5. 打包后的可执行文件（可选）

> 💡 关键提示：每天完成任务后运行 `git add . && git commit -m "完成XX部分" && git push` 保证进度安全

这个方案确保你每天只需专注 1-2 个核心任务，AI 会处理具体编码，你只需把握整体架构。按这个流程走，完全可以高质量完成大作业！