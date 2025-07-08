const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(process.env.DB_PATH, (err) => {
    if (err) {
        console.error('数据库连接出错:', err.message);
    } else {
        console.log('数据库连接成功');
    }
});

/**
 * 获取所有活动
 * @param {function} callback - 回调函数，处理查询结果
 */
const getAllActivities = (callback) => {
    const sql = `
        SELECT 
            a.id, 
            a.name, 
            a.sport_type, 
            a.start_time, 
            a.end_time, 
            a.location, 
            a.max_participants, 
            a.cost, 
            a.description,
            a.created_by
        FROM activities a
    `;
    db.all(sql, (err, rows) => {
        if (err) {
            return callback(err, null);
        }
        callback(null, rows);
    });
};

/**
 * 根据关键词搜索活动
 * @param {string} keyword - 搜索关键词
 * @param {function} callback - 回调函数，处理查询结果
 */
const searchActivities = (keyword, callback) => {
    const sql = `
        SELECT 
            a.id, 
            a.name, 
            a.sport_type, 
            a.start_time, 
            a.end_time, 
            a.location, 
            a.max_participants, 
            a.cost, 
            a.description,
            a.created_by,
            u.username
        FROM activities a
        JOIN users u ON a.created_by = u.id
        WHERE 
            a.name LIKE ? OR 
            a.sport_type LIKE ? OR 
            a.location LIKE ? OR 
            a.description LIKE ?
    `;
    const param = `%${keyword}%`;
    db.all(sql, [param, param, param, param], (err, rows) => {
        if (err) {
            console.error('搜索活动出错:', err); 
            return callback(err, null);
        }
        callback(null, rows);
    });
};

/**
 * 创建新活动
 * @param {Object} activity - 活动信息对象
 * @param {Function} callback - 回调函数，处理操作结果
 */
const createActivity = (activity, callback) => {
    const { name, description, sport_type, location, start_time, end_time, max_participants, cost, created_by } = activity;
    const sql = `
        INSERT INTO activities (
            name, description, sport_type, location, start_time, end_time, max_participants, cost, created_by
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.run(sql, [name, description, sport_type, location, start_time, end_time, max_participants, cost, created_by], function (err) {
        if (err) {
            console.error('数据库插入活动数据出错:', err); 
            return callback(err, null);
        }
        callback(null, this.lastID);
    });
};

/**
 * 获取用户创建的活动
 * @param {number} userId - 用户 ID
 * @param {function} callback - 回调函数，处理查询结果
 */
const getActivitiesByUser = (userId, callback) => {
    const sql = `
        SELECT 
            a.id, 
            a.name, 
            a.sport_type, 
            a.start_time, 
            a.end_time, 
            a.location, 
            a.max_participants, 
            a.cost, 
            a.description,
            a.created_by,
            u.username
        FROM activities a
        JOIN users u ON a.created_by = u.id
        WHERE a.created_by = ?
    `;
    db.all(sql, [userId], (err, rows) => {
        if (err) {
            return callback(err, null);
        }
        callback(null, rows);
    });
};

/**
 * 根据活动 ID 获取活动详情
 * @param {number} activityId - 活动 ID
 * @param {function} callback - 回调函数，处理查询结果
 */
const getActivityById = (activityId, callback) => {
    const sql = `
        SELECT 
            a.id, 
            a.name, 
            a.sport_type, 
            a.start_time, 
            a.end_time, 
            a.location, 
            a.max_participants, 
            a.cost, 
            a.description,
            a.created_by,
            u.username
        FROM activities a
        JOIN users u ON a.created_by = u.id
        WHERE a.id = ?
    `;
    db.get(sql, [activityId], (err, row) => {
        if (err) {
            return callback(err, null);
        }
        callback(null, row);
    });
};

module.exports = {
    getAllActivities,
    searchActivities,
    createActivity,
    getActivitiesByUser,
    getActivityById // 导出新方法
};
