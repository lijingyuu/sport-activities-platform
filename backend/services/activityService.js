const activityModel = require('../models/activityModel');

/**
 * 获取所有活动
 * @returns {Promise<Array>} - 包含所有活动信息的数组
 */
const getActivities = async () => {
    return new Promise((resolve, reject) => {
        activityModel.getAllActivities((err, activities) => {
            if (err) {
                reject(err);
            } else {
                resolve(activities);
            }
        });
    });
};

/**
 * 根据关键词搜索活动
 * @param {string} keyword - 搜索关键词
 * @returns {Promise<Array>} - 包含搜索结果的活动信息数组
 */
const searchActivities = async (keyword) => {
    return new Promise((resolve, reject) => {
        activityModel.searchActivities(keyword, (err, activities) => {
            if (err) {
                reject(err);
            } else {
                resolve(activities);
            }
        });
    });
};

/**
 * 创建新活动
 * @param {Object} activity - 活动信息对象
 * @returns {Promise<number>} - 新活动的 ID
 */
const createActivity = async (activity) => {
    return new Promise((resolve, reject) => {
        activityModel.createActivity(activity, (err, id) => {
            if (err) {
                console.error('服务层创建活动出错:', err); // 打印详细错误信息
                reject(err);
            } else {
                resolve(id);
            }
        });
    });
};

module.exports = {
    getActivities,
    searchActivities,
    createActivity
};
