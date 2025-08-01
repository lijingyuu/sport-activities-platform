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
    console.log('收到获取活动详情请求，活动 ID:', activityId); // 添加日志
    try {
        const activity = await activityService.getActivityById(activityId);
        console.log('获取到的活动详情:', activity); // 添加日志
        if (!activity) {
            return res.status(404).json({ message: '未找到该活动' });
        }
        res.status(200).json(activity);
    } catch (error) {
        console.error('获取活动详情失败:', error); // 添加日志
        res.status(500).json({ message: '获取活动详情失败', error: error.message });
    }
};

/**
 * 处理活动报名请求
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const registerForActivity = async (req, res) => {
    const activityId = parseInt(req.params.activityId, 10); // 转换为数值类型
    const { userId } = req.body;
    const parsedUserId = parseInt(userId, 10); // 转换为数值类型

    if (isNaN(activityId) || isNaN(parsedUserId)) {
        return res.status(400).json({ message: '活动 ID 或用户 ID 格式错误' });
    }

    try {
        const isFull = await activityService.checkActivityFull(activityId);
        if (isFull) {
            return res.status(400).json({ message: '该活动已报满' });
        }

        await activityService.createRegistration(parsedUserId, activityId);
        res.status(201).json({ message: '报名成功' });
    } catch (error) {
        console.error('处理活动报名请求出错:', error); // 添加错误日志
        res.status(500).json({ message: '报名失败', error: error.message });
    }
};

/**
 * 处理取消活动报名请求
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const cancelRegistration = async (req, res) => {
    try {
        // 解析活动 ID 和用户 ID
        const activityId = parseInt(req.params.activityId, 10);
        const { userId } = req.body;
        const parsedUserId = parseInt(userId, 10);

        // 检查 ID 是否为有效数字
        if (isNaN(activityId) || isNaN(parsedUserId)) {
            return res.status(400).json({ message: '活动 ID 或用户 ID 格式错误' });
        }

        // 调用服务层取消报名方法
        const changes = await activityService.cancelRegistration(parsedUserId, activityId);

        if (changes === 0) {
            return res.status(400).json({ message: '您未报名该活动' });
        }

        res.status(200).json({ message: '取消成功' });
    } catch (error) {
        // 打印详细错误信息
        console.error('处理取消活动报名请求出错:', error);
        res.status(500).json({ message: '取消失败', error: error.message });
    }
};

/**
 * 删除活动
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const deleteActivity = async (req, res) => {
    try {
        const activityId = parseInt(req.params.activityId, 10);
        if (isNaN(activityId)) {
            return res.status(400).json({ message: '活动 ID 格式错误' });
        }

        await activityService.deleteActivity(activityId);
        res.status(200).json({ message: '活动删除成功' });
    } catch (error) {
        console.error('删除活动出错:', error);
        res.status(500).json({ message: '删除活动失败', error: error.message });
    }
};

/**
 * 获取用户报名的活动
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const getActivitiesByUserRegistration = async (req, res) => {
    try {
        const userId = parseInt(req.params.userId, 10); // 转换为数值类型
        if (isNaN(userId)) {
            return res.status(400).json({ message: '用户 ID 格式错误' });
        }
        const activities = await activityService.getActivitiesByUserRegistration(userId);
        res.json(activities);
    } catch (error) {
        console.error('获取用户报名活动出错:', error);
        res.status(500).json({ error: '获取用户报名活动失败', details: error.message });
    }
};

/**
 * 创建评论
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const createComment = async (req, res) => {
    try {
        const { activityId } = req.params;
        const { userId, content } = req.body;
        const commentId = await activityService.createComment(userId, activityId, content);
        res.status(201).json({ message: '评论发表成功', commentId });
    } catch (error) {
        res.status(500).json({ message: '评论发表失败', error: error.message });
    }
};

/**
 * 获取活动的评论
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 */
const getCommentsByActivityId = async (req, res) => {
    const { activityId } = req.params;
    // 新增参数校验
    if (!activityId || activityId === '*') {
        return res.status(400).json({ message: '无效的活动ID' });
    }
    try {
        const comments = await activityService.getCommentsByActivityId(activityId);
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: '获取评论失败', error: error.message });
    }
};

module.exports = {
    getActivities,
    searchActivities,
    createActivity, // 确保包含该函数
    getActivitiesByUser,
    getActivityById,
    registerForActivity,
    cancelRegistration,
    deleteActivity, // 添加删除活动方法
    getActivitiesByUserRegistration,
    createComment,
    getCommentsByActivityId
};
