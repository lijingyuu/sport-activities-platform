const activityService = require('../services/activityService');

/**
 * 获取所有活动列表
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const getActivities = async (req, res) => {
    try {
        const activities = await activityService.getActivities();
        res.status(200).json(activities);
    } catch (error) {
        res.status(500).json({ message: '获取活动列表失败', error: error.message });
    }
};

/**
 * 根据关键词搜索活动
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const searchActivities = async (req, res) => {
    const { keyword } = req.query;
    try {
        const activities = await activityService.searchActivities(keyword);
        res.status(200).json(activities);
    } catch (error) {
        res.status(500).json({ message: '搜索活动失败', error: error.message });
    }
};

/**
 * 创建新活动
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const createActivity = async (req, res) => {
    try {
        const activityData = req.body;
        const activityId = await activityService.createActivity(activityData);
        res.status(201).json({ message: '活动创建成功', activityId });
    } catch (error) {
        console.error('控制器层创建活动出错:', error); // 打印详细错误信息
        res.status(500).json({ message: '活动创建失败', error: error.message });
    }
};

module.exports = {
    getActivities,
    searchActivities,
    createActivity
};
