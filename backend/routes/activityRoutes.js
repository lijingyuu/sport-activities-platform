const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');

// 打印所有函数的类型，包括新增的 getActivitiesByUserRegistration
// console.log('getActivities 类型:', typeof activityController.getActivities);
// console.log('searchActivities 类型:', typeof activityController.searchActivities);
// console.log('createActivity 类型:', typeof activityController.createActivity);
// console.log('getActivitiesByUser 类型:', typeof activityController.getActivitiesByUser);
// console.log('cancelRegistration 类型:', typeof activityController.cancelRegistration);
// console.log('getActivitiesByUserRegistration 类型:', typeof activityController.getActivitiesByUserRegistration); // 打印新函数类型

// 获取所有活动
router.get('/', activityController.getActivities);

// 搜索活动，使用 POST 请求
router.post('/search', activityController.searchActivities);

// 获取用户创建的活动
router.get('/user/:userId', activityController.getActivitiesByUser);

// 根据活动 ID 获取活动详情
router.get('/:activityId', activityController.getActivityById);

// 活动报名接口
router.post('/:activityId/register', activityController.registerForActivity);

// 取消活动报名接口
router.post('/:activityId/cancel', activityController.cancelRegistration);

// 删除活动接口
router.delete('/:activityId', activityController.deleteActivity);

// 添加创建活动的路由
router.post('/', activityController.createActivity);

// 打印新函数类型
// console.log('getActivitiesByUserRegistration 类型:', typeof activityController.getActivitiesByUserRegistration);

// 获取用户报名的活动
router.get('/user/:userId/registrations', activityController.getActivitiesByUserRegistration);

// 创建评论
router.post('/:activityId/comments', activityController.createComment);

// 获取活动的评论
router.get('/:activityId/comments', activityController.getCommentsByActivityId);

module.exports = router;
