const userService = require('../services/userService');
const jwt = require('jsonwebtoken');

// 处理用户注册请求
const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const userId = await userService.registerUser({ username, email, password });
        res.status(201).json({ message: '注册成功', userId });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// 处理用户登录请求
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userService.loginUser(email, password);
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.status(200).json({
            message: '登录成功',
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            },
            token
        });
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

// 导出函数
module.exports = {
    register,
    login
};