# Mini Mall 微型电商平台

一个基于 React + Express + Prisma 的微型电商系统，分为**买家端**与**管理端**，覆盖商品浏览、购物车、下单、模拟支付、订单管理等完整流程。

## 功能特性

### 买家端（浅色主题）
- 用户注册 / 登录（JWT 认证）
- 商品列表：关键词搜索（名称、描述）+ 分类筛选
- 商品详情页、加入购物车（未登录自动跳转登录页）
- 购物车：修改数量、删除商品、实时小计
- 提交订单（自动扣减库存并清空购物车）
- 订单列表与订单详情
- 模拟支付（支付宝 / 微信等支付方式选择）

### 管理端（深色主题）
- 商品管理：新增、编辑、删除、按分类筛选
- 订单管理：查看全部订单（含下单用户信息）、按状态筛选、修改订单状态
- 管理端不提供任何购物功能（无购物车、无购买入口），导航仅含「商品管理」「订单管理」

## 技术栈

| 层级 | 技术 |
| --- | --- |
| 前端框架 | React 18 + TypeScript |
| 构建工具 | Vite 5 |
| 路由 | React Router v6 |
| 样式 | TailwindCSS 3 |
| HTTP 客户端 | Axios |
| 状态管理 | React Context（Auth / Cart） |
| 后端框架 | Express 4 + TypeScript |
| ORM | Prisma 5 |
| 数据库 | SQLite |
| 认证 | JWT（有效期 1 天）+ bcryptjs 密码哈希 |
| 参数校验 | Zod |

## 项目结构

```
Mini Mall/
├── client/                        # 前端（端口 5173）
│   ├── src/
│   │   ├── components/            # Header / ProductCard / ProtectedRoute / Toast
│   │   ├── context/               # AuthContext、CartContext
│   │   ├── pages/                 # 页面组件（含 AdminProducts、AdminOrders）
│   │   ├── services/api.ts        # API 封装与拦截器
│   │   ├── types/index.ts         # 类型定义
│   │   ├── App.tsx                # 路由入口
│   │   └── main.tsx
│   ├── vite.config.ts             # 代理 /api → localhost:3000
│   └── tailwind.config.js
└── server/                        # 后端（端口 3000）
    ├── src/
    │   ├── controllers/           # 控制器层
    │   ├── services/              # 业务逻辑层
    │   ├── routes/                # 路由定义
    │   ├── middleware/            # JWT 认证 / 错误处理
    │   ├── utils/                 # jwt.ts、password.ts
    │   ├── validators/            # Zod 校验规则
    │   ├── app.ts                 # Express 应用
    │   └── server.ts              # 启动入口
    └── prisma/
        ├── schema.prisma          # 数据模型
        ├── migrations/            # 数据库迁移
        ├── seed.ts                # 示例商品数据（8 条）
        └── init-admin.ts          # 管理员账号初始化
```

## 快速开始

### 环境要求
- Node.js 18+
- npm

### 1. 启动后端

```bash
cd server
npm install
```

在 `server/` 下创建 `.env` 文件：

```env
DATABASE_URL="file:./data/db.sqlite"
JWT_SECRET="your-secret-key-change-in-production"
PORT=3000
```

初始化数据库并导入示例数据：

```bash
# 首次运行时确保 SQLite 数据目录存在（Windows PowerShell）
New-Item -ItemType Directory -Force -Path prisma/data
# macOS / Linux 使用：mkdir -p prisma/data

npx prisma migrate deploy      # 应用数据库迁移，创建 SQLite 数据库
npx tsx prisma/seed.ts        # 导入 8 条示例商品
npx tsx prisma/init-admin.ts  # 创建管理员账号
npm run dev                   # 启动后端：http://localhost:3000
```

### 2. 启动前端

```bash
cd client
npm install
npm run dev                # 启动前端：http://localhost:5173
```

浏览器访问 http://localhost:5173 即可。前端 `/api` 请求通过 Vite 代理转发到后端 3000 端口。

### 默认管理员账号

| 邮箱 | 密码 |
| --- | --- |
| admin@example.com | admin123 |

> 以上为本地开发用默认凭据，部署到生产环境前请务必修改。

## 常用脚本

| 目录 | 命令 | 说明 |
| --- | --- | --- |
| client | `npm run dev` | 启动 Vite 开发服务器 |
| client | `npm run build` | 类型检查并构建生产包 |
| client | `npm run lint` | ESLint 检查 |
| client | `npm run preview` | 预览构建产物 |
| server | `npm run dev` | tsx watch 启动后端 |
| server | `npm run build` | 编译 TypeScript 到 `dist/` |
| server | `npm start` | 运行编译后的 `dist/server.js` |

## API 一览

统一前缀 `/api`，需要登录的接口请携带请求头 `Authorization: Bearer <token>`。

### 认证

| 方法 | 路径 | 说明 | 鉴权 |
| --- | --- | --- | --- |
| POST | `/auth/register` | 注册（username ≥3，password ≥6） | 否 |
| POST | `/auth/login` | 登录（使用 email + password） | 否 |
| GET | `/auth/me` | 获取当前用户 | 是 |

### 商品

| 方法 | 路径 | 说明 | 鉴权 |
| --- | --- | --- | --- |
| GET | `/products?category=&search=` | 商品列表（支持分类与关键词搜索） | 否 |
| GET | `/products/categories` | 分类列表 | 否 |
| GET | `/products/:id` | 商品详情 | 否 |

### 购物车

| 方法 | 路径 | 说明 | 鉴权 |
| --- | --- | --- | --- |
| GET | `/cart` | 获取购物车（返回 items、totalPrice、totalItems） | 是 |
| POST | `/cart` | 加入购物车 `{ productId, quantity }` | 是 |
| PUT | `/cart/:id` | 修改数量 `{ quantity }` | 是 |
| DELETE | `/cart/:id` | 移除商品 | 是 |

### 订单与支付

| 方法 | 路径 | 说明 | 鉴权 |
| --- | --- | --- | --- |
| POST | `/orders` | 由购物车生成订单（扣库存、清空购物车） | 是 |
| GET | `/orders` | 我的订单列表 | 是 |
| GET | `/orders/:id` | 订单详情（仅限本人） | 是 |
| POST | `/payment` | 模拟支付 `{ orderId, paymentMethod }` | 是 |

### 管理端

| 方法 | 路径 | 说明 | 鉴权 |
| --- | --- | --- | --- |
| GET | `/admin/products` | 商品列表（支持分类/搜索） | 管理员 |
| GET | `/admin/products/:id` | 商品详情 | 管理员 |
| POST | `/admin/products` | 新增商品（字段均必填） | 管理员 |
| PUT | `/admin/products/:id` | 更新商品 | 管理员 |
| DELETE | `/admin/products/:id` | 删除商品 | 管理员 |
| GET | `/admin/orders?status=` | 全部订单（含用户信息，可按状态筛选） | 管理员 |
| GET | `/admin/orders/:id` | 订单详情 | 管理员 |
| PUT | `/admin/orders/:id/status` | 修改订单状态 `{ status }` | 管理员 |

其他：`GET /api/health` 健康检查。

## 数据模型

```
User 1 ──< CartItem >── 1 Product
User 1 ──< Order 1 ──< OrderItem >── 1 Product
```

- **User**：id、username（唯一）、email（唯一）、password（哈希）、role（`user` / `admin`）
- **Product**：id、name、description、price、category、stock、imageUrl
- **CartItem**：userId + productId 组合唯一，quantity
- **Order**：userId、totalPrice、status
- **OrderItem**：orderId、productId、quantity、下单时的 price 快照

## 订单状态

```
pending（待支付） → paid（已支付） → shipped（已发货） → completed（已完成）
                                   ↘ cancelled（已取消）
```

- 买家下单后为 `pending`，模拟支付成功后变为 `paid`
- 管理员可将订单改为 `pending` / `paid` / `shipped` / `completed` / `cancelled` 中任一状态

## 说明与限制

- **支付为模拟实现**：服务端延迟 1.5 秒后返回随机交易号并将订单置为 `paid`，未接入真实支付网关。
- **数据库为 SQLite**，数据文件位于 `server/prisma/data/db.sqlite`，已被 `.gitignore` 忽略，需按上述步骤本地生成。
- `seed.ts` 使用 `createMany` 且商品无唯一约束，**重复执行会产生重复商品**。
- `.env` 已在忽略列表中，仓库不包含任何真实密钥。
- 开发环境未配置限流、CSRF、CORS 白名单等安全策略，不建议直接用于生产部署。
