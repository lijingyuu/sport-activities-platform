import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ActivityDetail = () => {
  const { activityId } = useParams();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivityDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/activities/${activityId}`);
        setActivity(response.data);
      } catch (err) {
        setError('获取活动详情失败，请稍后重试');
        console.error('获取活动详情出错:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchActivityDetail();
  }, [activityId]);

  if (loading) return <div className="text-center py-20 text-xl">加载中...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!activity) return <div className="text-center py-20 text-orange-500">未找到该活动</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">活动详情 - {activity.name}</h1>
      <p className="mb-2">类型: {activity.sport_type}</p>
      <p className="mb-2">地点: {activity.location}</p>
      <p>时间: {activity.start_time} - {activity.end_time}</p>
      <p>创建者 ID: {activity.created_by}</p>
      <p>创建者用户名: {activity.username}</p>
      {/* 可添加更多活动信息 */}
    </div>
  );
};

export default ActivityDetail;
