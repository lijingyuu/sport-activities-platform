import React from 'react';
import { Link } from 'react-router-dom';

const ActivityCard = ({ activity }) => {
    console.log('ActivityCard 接收到的活动数据:', activity); 
    return (
        // 确保链接路径正确
        <Link to={`/activity/${activity.id}`} className="border p-4 rounded-lg block hover:bg-gray-100 transition-colors">
            {activity.name && <h3 className="text-xl font-bold mb-2">{activity.name}</h3>}
            {activity.sport_type && <p className="mb-2">类型: {activity.sport_type}</p>}
            {activity.location && <p className="mb-2">地点: {activity.location}</p>}
            {activity.start_time && activity.end_time && <p>时间: {activity.start_time} - {activity.end_time}</p>}
            {activity.username && <p>创建者用户名: {activity.username}</p>}
            {/* 新增显示活动价格 */}
            {activity.cost !== undefined && <p>价格: {activity.cost} 元</p>}
        </Link>
    );
};

export default ActivityCard;
