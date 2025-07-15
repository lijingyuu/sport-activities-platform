require('dotenv').config();
const express = require('express');
const path = require('path');  // 新增path模块
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3001;

// 新增静态资源托管 (放在其他中间件之前)
app.use(express.static(path.join(__dirname, '../public')));

// 保留现有中间件配置
app.use(cors());
app.use(express.json());

// 添加日志中间件
app.use((req, res, next) => {
    console.log(`收到请求: ${req.method} ${req.url}`);
    console.log('请求头:', req.headers);
    console.log('请求体:', req.body);
    next();
});

// 引入用户相关的路由模块
const userRoutes = require('./routes/userRoutes');
// 打印路由加载信息
console.log('用户路由已加载:', userRoutes);
// 将用户路由挂载到 /api 路径下
app.use('/api', userRoutes);

// 引入活动相关的路由模块
const activityRoutes = require('./routes/activityRoutes');
// 打印路由加载信息
console.log('活动路由已加载:', activityRoutes);
// 将活动路由挂载到 /api/activities 路径下
app.use('/api/activities', activityRoutes);

// 启动服务器
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// 添加根路径的 GET 请求处理
app.get('/', (req, res) => {
    res.send('后端服务器正常运行');
});

// 新增SPA回退路由 (放在所有路由之后)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});
