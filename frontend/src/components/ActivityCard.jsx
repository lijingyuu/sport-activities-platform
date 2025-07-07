import React from 'react';

const ActivityCard = ({ activity }) => {
    return (
        <div className="border p-4 rounded-lg">
            <h3 className="text-xl font-bold mb-2">{activity.name}</h3>
            <p className="mb-2">类型: {activity.sport_type}</p>
            <p className="mb-2">地点: {activity.location}</p>
            <p>时间: {activity.start_time} - {activity.end_time}</p>
        </div>
    );
};

export default ActivityCard;
