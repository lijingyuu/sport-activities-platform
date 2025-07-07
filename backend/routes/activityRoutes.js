const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

// 获取所有活动
router.get('/', activityController.getActivities);
// 搜索活动，使用 POST 请求
router.post('/search', activityController.searchActivities);

// 创建活动
router.post('/', activityController.createActivity);

module.exports = router;
