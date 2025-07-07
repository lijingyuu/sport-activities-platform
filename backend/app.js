require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3001;

// 配置 cors 中间件，允许所有来源的请求
app.use(cors());

// 解析 JSON 格式的请求体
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
