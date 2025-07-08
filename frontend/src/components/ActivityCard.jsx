import React from 'react';

const ActivityCard = ({ activity }) => {
    console.log('ActivityCard 接收到的活动数据:', activity); // 打印接收到的活动数据
    return (
        <div className="border p-4 rounded-lg">
            {activity.name && <h3 className="text-xl font-bold mb-2">{activity.name}</h3>}
            {activity.sport_type && <p className="mb-2">类型: {activity.sport_type}</p>}
            {activity.location && <p className="mb-2">地点: {activity.location}</p>}
            {activity.start_time && activity.end_time && <p>时间: {activity.start_time} - {activity.end_time}</p>}
            {/* 显示创建者信息 */}
            {activity.created_by && <p>创建者: {activity.creatorUsername || '未知'}</p>}
        </div>
    );
};

export default ActivityCard;
