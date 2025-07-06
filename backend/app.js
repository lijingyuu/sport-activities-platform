require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

// 中间件
app.use(express.json());

// 引入路由
const userRoutes = require('./routes/userRoutes');
app.use('/api', userRoutes);

// 启动服务器
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
