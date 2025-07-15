// 在现有配置基础上调整顺序
const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

// 中间件配置
app.use(cors());
app.use(express.json());

// 静态资源托管（必须放在路由之前）
app.use(express.static(path.join(__dirname, 'public'))); 

// 保留现有日志中间件
app.use((req, res, next) => {
    console.log(`收到请求: ${req.method} ${req.url}`);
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

// 修改数据库路径为绝对路径
process.env.DB_PATH = 'D:/LJY/Web/sport-activities-platform/backend/sport.db'; 

// 或在.env文件中修改
// DB_PATH=D:/LJY/Web/sport-activities-platform/sport-platform-build/sport.db

// SPA回退路由（必须最后）
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});