const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// 输出 userController 中 login 函数的类型，用于调试
console.log('userController.login 类型:', typeof userController.login);

// 定义注册路由
router.post('/register', userController.register);
// 定义登录路由
router.post('/login', userController.login);

module.exports = router;
