const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');

// 注册新用户
const registerUser = async (userData) => {
    try {
        const { username, email, password } = userData;
        const existingUser = await new Promise((resolve, reject) => {
            userModel.getUserByEmail(email, (err, user) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(user);
                }
            });
        });

        if (existingUser) {
            throw new Error('用户已存在');
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userId = await new Promise((resolve, reject) => {
            userModel.createUser({ username, email, password: hashedPassword }, (err, id) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(id);
                }
            });
        });

        return userId;
    } catch (error) {
        throw error;
    }
};

// 用户登录
const loginUser = async (email, password) => {
    if (!email || !password) {
        throw new Error('邮箱和密码不能为空');
    }
    return new Promise((resolve, reject) => {
        userModel.getUserByEmail(email, async (err, user) => {
            if (err) {
                reject(err);
            } else if (!user) {
                reject(new Error('用户不存在'));
            } else {
                const isPasswordValid = await bcrypt.compare(password, user.password);
                if (isPasswordValid) {
                    resolve(user);
                } else {
                    reject(new Error('密码错误'));
                }
            }
        });
    });
};

module.exports = {
    registerUser,
    loginUser
};