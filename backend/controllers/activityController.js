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
    const { keyword } = req.body;
    if (!keyword) {
        return res.status(400).json({ message: '缺少搜索关键词' });
    }
    try {
        const activities = await activityService.searchActivities(keyword);
        if (activities.length === 0) {
            res.status(200).json({ fault: "没有搜索到相关活动" });
            return;
        }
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
        res.status(500).json({ message: '活动创建失败', error: error.message });
    }
};

/**
 * 获取用户创建的活动
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const getActivitiesByUser = async (req, res) => {
    try {
        const userId = req.params.userId;
        const activities = await activityService.getActivitiesByUser(userId);
        res.json(activities);
    } catch (error) {
        console.error('获取用户活动出错:', error);
        res.status(500).json({ error: '获取用户活动失败' });
    }
};

/**
 * 根据活动 ID 获取活动详情
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const getActivityById = async (req, res) => {
    const { activityId } = req.params;
    try {
        const activity = await activityService.getActivityById(activityId);
        if (!activity) {
            return res.status(404).json({ message: '未找到该活动' });
        }
        res.status(200).json(activity);
    } catch (error) {
        res.status(500).json({ message: '获取活动详情失败', error: error.message });
    }
};

module.exports = {
    getActivities,
    searchActivities,
    createActivity,
    getActivitiesByUser,
    getActivityById // 导出新方法
};
