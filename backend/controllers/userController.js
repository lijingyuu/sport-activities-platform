const jwt = require('jsonwebtoken');
const userService = require('../services/userService');

const register = async (req, res) => {
    try {
        const userData = req.body;
        const userId = await userService.registerUser(userData);

        // 生成 JWT token
        const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
            expiresIn: '1h'
        });

        res.status(201).json({
            message: '用户注册成功',
            token
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    register
};
