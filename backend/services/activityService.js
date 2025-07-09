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
                reject(err);
            } else {
                resolve(id);
            }
        });
    });
};

/**
 * 获取用户创建的活动
 * @param {number} userId - 用户 ID
 * @returns {Promise<Array>} - 包含用户创建活动信息的数组
 */
const getActivitiesByUser = async (userId) => {
    return new Promise((resolve, reject) => {
        activityModel.getActivitiesByUser(userId, (err, activities) => {
            if (err) {
                reject(err);
            } else {
                resolve(activities);
            }
        });
    });
};

/**
 * 根据活动 ID 获取活动详情
 * @param {number} activityId - 活动 ID
 * @returns {Promise<Object>} - 包含活动详情的对象
 */
const getActivityById = async (activityId) => {
    console.log('服务层收到获取活动详情请求，活动 ID:', activityId); // 添加日志
    return new Promise((resolve, reject) => {
        activityModel.getActivityById(activityId, (err, activity) => {
            if (err) {
                console.error('模型层获取活动详情出错:', err); // 添加日志
                reject(err);
            } else {
                console.log('模型层返回的活动详情:', activity); // 添加日志
                resolve(activity);
            }
        });
    });
};

/**
 * 创建报名记录
 * @param {number} userId - 用户 ID
 * @param {number} activityId - 活动 ID
 * @returns {Promise<number>} - 新报名记录的 ID
 */
const createRegistration = async (userId, activityId) => {
    return new Promise((resolve, reject) => {
        activityModel.createRegistration(userId, activityId, (err, id) => {
            if (err) {
                reject(err);
            } else {
                resolve(id);
            }
        });
    });
};

/**
 * 检查活动是否已满
 * @param {number} activityId - 活动 ID
 * @returns {Promise<boolean>} - 活动是否已满
 */
const checkActivityFull = async (activityId) => {
    return new Promise((resolve, reject) => {
        activityModel.checkActivityFull(activityId, (err, isFull) => {
            if (err) {
                reject(err);
            } else {
                resolve(isFull);
            }
        });
    });
};

/**
 * 取消报名记录
 * @param {number} userId - 用户 ID
 * @param {number} activityId - 活动 ID
 * @returns {Promise<number>} - 受影响的行数
 */
const cancelRegistration = async (userId, activityId) => {
    return new Promise((resolve, reject) => {
        activityModel.cancelRegistration(userId, activityId, (err, changes) => {
            if (err) {
                // 打印错误信息
                console.error('服务层取消报名出错:', err);
                reject(err);
            } else {
                resolve(changes);
            }
        });
    });
};

/**
 * 删除活动及其相关信息
 * @param {number} activityId - 活动 ID
 * @returns {Promise<void>}
 */
const deleteActivity = async (activityId) => {
    return new Promise((resolve, reject) => {
        // 先删除活动相关的报名记录
        activityModel.deleteRegistrationsByActivityId(activityId, (err) => {
            if (err) {
                console.error('删除活动报名记录出错:', err);
                return reject(err);
            }

            // 再删除活动评论
            activityModel.deleteCommentsByActivityId(activityId, (err) => {
                if (err) {
                    console.error('删除活动评论出错:', err);
                    return reject(err);
                }

                // 最后删除活动本身
                activityModel.deleteActivity(activityId, (err) => {
                    if (err) {
                        console.error('删除活动出错:', err);
                        return reject(err);
                    }
                    resolve();
                });
            });
        });
    });
};

/**
 * 获取用户报名的活动
 * @param {number} userId - 用户 ID
 * @returns {Promise<Array>} - 包含用户报名活动信息的数组
 */
const getActivitiesByUserRegistration = async (userId) => {
    return new Promise((resolve, reject) => {
        activityModel.getActivitiesByUserRegistration(userId, (err, activities) => {
            if (err) {
                console.error('模型层获取用户报名活动出错:', err);
                reject(err);
            } else {
                resolve(activities);
            }
        });
    });
};

/**
 * 创建评论
 * @param {number} userId - 用户 ID
 * @param {number} activityId - 活动 ID
 * @param {string} content - 评论内容
 * @returns {Promise<number>} - 新评论的 ID
 */
const createComment = async (userId, activityId, content) => {
    return new Promise((resolve, reject) => {
        activityModel.createComment(userId, activityId, content, (err, id) => {
            if (err) {
                reject(err);
            } else {
                resolve(id);
            }
        });
    });
};

/**
 * 获取活动的评论
 * @param {number} activityId - 活动 ID
 * @returns {Promise<Array>} - 包含评论信息的数组
 */
const getCommentsByActivityId = async (activityId) => {
    return new Promise((resolve, reject) => {
        activityModel.getCommentsByActivityId(activityId, (err, comments) => {
            if (err) {
                reject(err);
            } else {
                resolve(comments);
            }
        });
    });
};

module.exports = {
    getActivities,
    searchActivities,
    createActivity,
    getActivitiesByUser,
    getActivityById,
    createRegistration,
    checkActivityFull,
    cancelRegistration,
    deleteActivity,
    getActivitiesByUserRegistration,
    createComment,
    getCommentsByActivityId
};
