import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ActivityCard from '../components/ActivityCard';
import { useAuth } from '../contexts/AuthContext';

const MyActivities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  const fetchMyActivities = async () => {
    if (!user) {
      setError('请先登录');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`http://localhost:3001/api/activities/user/${user.id}`);
      const data = Array.isArray(response.data) ? response.data : [];
      setActivities(data);
    } catch (err) {
      setError('获取我的活动失败，请稍后重试');
      console.error('获取我的活动出错:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyActivities();
  }, [user]);

  if (loading) return <div className="text-center py-20 text-xl">加载中...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-gray-800 text-3xl font-bold mb-8 text-center">我创建的活动</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map(activity => (
          <ActivityCard key={activity.id} activity={activity} />
        ))}
      </div>
    </div>
  );
};

export default MyActivities;
