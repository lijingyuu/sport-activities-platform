const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(process.env.DB_PATH, (err) => {
    if (err) {
        console.error('数据库连接出错:', err.message);
    } else {
        console.log('数据库连接成功');
    }
});

// 添加数据库连接检查函数
const checkDatabaseConnection = () => {
    return new Promise((resolve, reject) => {
        db.get('SELECT 1', (err) => {
            if (err) {
                console.error('数据库查询测试出错:', err); // 添加日志
                reject(err);
            } else {
                console.log('数据库查询测试成功'); // 添加日志
                resolve();
            }
        });
    });
};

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
            u.username,
            COUNT(r.id) AS registered_count
        FROM activities a
        JOIN users u ON a.created_by = u.id
        LEFT JOIN registrations r ON a.id = r.activity_id
        WHERE a.id = ?
        GROUP BY a.id, u.username
    `;
    const userSql = `
        SELECT 
            u.id,
            u.username,
            u.email
        FROM users u
        JOIN registrations r ON u.id = r.user_id
        WHERE r.activity_id = ?
    `;
    db.get(sql, [activityId], (err, row) => {
        if (err) {
            return callback(err, null);
        }
        db.all(userSql, [activityId], (userErr, users) => {
            if (userErr) {
                return callback(userErr, null);
            }
            if (row) {
                row.registered_users = users;
            }
            callback(null, row);
        });
    });
};

/**
 * 创建报名记录
 * @param {number} userId - 用户 ID
 * @param {number} activityId - 活动 ID
 * @param {function} callback - 回调函数，处理操作结果
 */
const createRegistration = async (userId, activityId, callback) => {
    try {
        await checkDatabaseConnection();
        const sql = `
            INSERT INTO registrations (user_id, activity_id)
            VALUES (?, ?)
        `;
        db.run(sql, [userId, activityId], function (err) {
            if (err) {
                console.error('创建报名记录出错:', err);
                return callback(err, null);
            }
            callback(null, this.lastID);
        });
    } catch (error) {
        console.error('数据库连接检查失败:', error);
        callback(error, null);
    }
};

/**
 * 检查活动是否已满
 * @param {number} activityId - 活动 ID
 * @param {function} callback - 回调函数，处理查询结果
 */
const checkActivityFull = (activityId, callback) => {
    const sql = `
        SELECT 
            a.max_participants,
            COUNT(r.id) AS registered_count
        FROM activities a
        LEFT JOIN registrations r ON a.id = r.activity_id
        WHERE a.id = ?
        GROUP BY a.id
    `;
    db.get(sql, [activityId], (err, row) => {
        if (err) {
            return callback(err, null);
        }
        const isFull = row && row.max_participants !== null && row.registered_count >= row.max_participants;
        callback(null, isFull);
    });
};

// 确保 checkActivityFull 被正确导出
module.exports = {
    getAllActivities,
    searchActivities,
    createActivity,
    getActivitiesByUser,
    getActivityById,
    createRegistration,
    checkActivityFull // 添加这一行
};

/**
 * 取消报名记录
 * @param {number} userId - 用户 ID
 * @param {number} activityId - 活动 ID
 * @param {function} callback - 回调函数，处理操作结果
 */
const cancelRegistration = (userId, activityId, callback) => {
    const sql = `
        DELETE FROM registrations 
        WHERE user_id = ? AND activity_id = ?
    `;
    db.run(sql, [userId, activityId], function (err) {
        if (err) {
            // 打印错误信息
            console.error('取消报名记录出错:', err);
            return callback(err, null);
        }
        callback(null, this.changes);
    });
};

/**
 * 删除活动相关的报名记录
 * @param {number} activityId - 活动 ID
 * @param {function} callback - 回调函数，处理操作结果
 */
const deleteRegistrationsByActivityId = (activityId, callback) => {
    const sql = `
        DELETE FROM registrations 
        WHERE activity_id = ?
    `;
    db.run(sql, [activityId], function (err) {
        if (err) {
            console.error('删除活动报名记录出错:', err);
            return callback(err);
        }
        callback(null);
    });
};

/**
 * 删除活动相关的评论
 * @param {number} activityId - 活动 ID
 * @param {function} callback - 回调函数，处理操作结果
 */
const deleteCommentsByActivityId = (activityId, callback) => {
    const sql = `
        DELETE FROM comments 
        WHERE activity_id = ?
    `;
    db.run(sql, [activityId], function (err) {
        if (err) {
            console.error('删除活动评论出错:', err);
            return callback(err);
        }
        callback(null);
    });
};

/**
 * 删除活动
 * @param {number} activityId - 活动 ID
 * @param {function} callback - 回调函数，处理操作结果
 */
const deleteActivity = (activityId, callback) => {
    const sql = `
        DELETE FROM activities 
        WHERE id = ?
    `;
    db.run(sql, [activityId], function (err) {
        if (err) {
            console.error('删除活动出错:', err);
            return callback(err);
        }
        callback(null);
    });
};

module.exports = {
    getAllActivities,
    searchActivities,
    createActivity,
    getActivitiesByUser,
    getActivityById,
    createRegistration,
    checkActivityFull,
    cancelRegistration,
    deleteRegistrationsByActivityId,
    deleteCommentsByActivityId,
    deleteActivity
};

/**
 * 获取用户报名的活动
 * @param {number} userId - 用户 ID
 * @param {function} callback - 回调函数，处理查询结果
 */
const getActivitiesByUserRegistration = (userId, callback) => {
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
        JOIN registrations r ON a.id = r.activity_id
        JOIN users u ON r.user_id = u.id
        WHERE r.user_id = ?
    `;
    db.all(sql, [userId], (err, rows) => {
        if (err) {
            console.error('数据库查询用户报名活动出错:', err);
            return callback(err, null);
        }
        callback(null, rows);
    });
};

module.exports = {
    getAllActivities,
    searchActivities,
    createActivity,
    getActivitiesByUser,
    getActivityById,
    createRegistration,
    checkActivityFull,
    cancelRegistration,
    deleteRegistrationsByActivityId,
    deleteCommentsByActivityId,
    deleteActivity,
    getActivitiesByUserRegistration
};

/**
 * 创建评论
 * @param {number} userId - 用户 ID
 * @param {number} activityId - 活动 ID
 * @param {string} content - 评论内容
 * @param {function} callback - 回调函数，处理操作结果
 */
const createComment = (userId, activityId, content, callback) => {
    const sql = `
        INSERT INTO comments (user_id, activity_id, content)
        VALUES (?, ?, ?)
    `;
    db.run(sql, [userId, activityId, content], function (err) {
        if (err) {
            console.error('创建评论出错:', err);
            return callback(err, null);
        }
        callback(null, this.lastID);
    });
};

/**
 * 获取活动的评论
 * @param {number} activityId - 活动 ID
 * @param {function} callback - 回调函数，处理查询结果
 */
const getCommentsByActivityId = (activityId, callback) => {
    const sql = `
        SELECT 
            c.id,
            c.content,
            c.created_at,
            u.username
        FROM comments c
        JOIN users u ON c.user_id = u.id
        WHERE c.activity_id = ?
        ORDER BY c.created_at DESC
    `;
    db.all(sql, [activityId], (err, rows) => {
        if (err) {
            console.error('获取活动评论出错:', err);
            return callback(err, null);
        }
        callback(null, rows);
    });
};

module.exports = {
    getAllActivities,
    searchActivities,
    createActivity,
    getActivitiesByUser,
    getActivityById,
    createRegistration,
    checkActivityFull,
    cancelRegistration,
    deleteActivity,
    deleteRegistrationsByActivityId,
    deleteCommentsByActivityId,
    getActivitiesByUserRegistration,
    createComment,
    getCommentsByActivityId
};
