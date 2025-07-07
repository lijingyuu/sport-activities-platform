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
            a.current_participants, 
            a.cost, 
            a.description 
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
            a.current_participants, 
            a.cost, 
            a.description 
        FROM activities a
        WHERE 
            a.name LIKE ? OR 
            a.sport_type LIKE ? OR 
            a.location LIKE ? OR 
            a.description LIKE ?
    `;
    const param = `%${keyword}%`;
    console.log('执行的 SQL 语句:', sql); // 打印 SQL 语句
    console.log('SQL 参数:', [param, param, param, param]); // 打印 SQL 参数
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
            console.error('数据库插入活动数据出错:', err); // 打印详细错误信息
            return callback(err, null);
        }
        callback(null, this.lastID);
    });
};

module.exports = {
    getAllActivities,
    searchActivities,
    createActivity
};
