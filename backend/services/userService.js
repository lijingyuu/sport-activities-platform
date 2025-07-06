const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');

const registerUser = async (userData) => {
    try {
        const { username, email, password } = userData;
        // 检查用户是否已存在
        const existingUser = await new Promise((resolve, reject) => {
            userModel.getUserByEmail(email, (err, user) => {
                if (err) reject(err);
                else resolve(user);
            });
        });

        if (existingUser) {
            throw new Error('用户已存在');
        }

        // 密码加密
        const hashedPassword = await bcrypt.hash(password, 10);

        // 创建新用户
        const userId = await new Promise((resolve, reject) => {
            userModel.createUser({ username, email, password: hashedPassword }, (err, id) => {
                if (err) reject(err);
                else resolve(id);
            });
        });

        return userId;
    } catch (error) {
        throw error;
    }
};

module.exports = {
    registerUser
};
