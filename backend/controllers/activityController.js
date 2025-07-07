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
    // 从请求体中获取关键词
    const { keyword } = req.body;
    if (!keyword) {
        return res.status(400).json({ message: '缺少搜索关键词' });
    }
    console.log('收到的搜索关键词:', keyword); 
    try {
        const activities = await activityService.searchActivities(keyword);
        // 如果搜索结果为空，返回包含 fault 字段的对象
        if (activities.length === 0) {
            res.status(200).json({ fault: "没有搜索到相关活动" });
            return;
        }
        console.log('搜索结果:', activities); 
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

module.exports = {
    getActivities,
    searchActivities,
    createActivity
};
